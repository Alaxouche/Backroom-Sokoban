# MonSokoban : manuel développeur

> **Brouillon.** La partie 2 (analyse et conception) est rédigée. La partie 3 décrit l'organisation **prévue** du code : elle sera complétée pendant le développement.
> Les diagrammes sont dans `docs/diagrammes/` (SVG) et les maquettes d'écrans dans `docs/maquettes/` (PNG), générés depuis `conception-app/`.

## 1. Sommaire

1. Sommaire
2. Analyse et conception du logiciel
   1. Cas d'utilisation
   2. Diagrammes de classes
   3. Diagrammes de séquence
   4. Autres diagrammes
3. Programmation du logiciel
   1. Arborescence du projet
   2. Écrans, contrôles et gestionnaires d'événements
   3. Format des fichiers
   4. Points importants du code

## 2. Analyse et conception du logiciel

### 2.1 Cas d'utilisation

![Cas d'utilisation](diagrammes/cas-utilisation.svg)

**Justification.** Ce diagramme délimite ce que l'application doit permettre, du point de vue de l'utilisateur. Il sert de liste de contrôle pour l'interface : chaque cas correspond à un bouton, une touche, un geste de souris ou un écran.

**Commentaires.**
- **Acteurs.** Le *Joueur* est l'acteur principal. Le *Créateur de niveaux* n'existe que si l'éditeur (bonus) est réalisé. C'est une spécialisation du joueur : il peut aussi jouer.
- **"Pousser une caisse" étend "Se déplacer".** Le joueur ne choisit pas de pousser : il se déplace, et la poussée n'a lieu que si une caisse est devant lui.
- **"Faire disparaître un smiler" étend "Orienter la lampe torche".** Elle n'a lieu que si la lampe vise un smiler assez longtemps.
- **"Lancer une partie" inclut "Choisir le mode de jeu".** Ce choix est fait à chaque lancement.
- **"Choisir un niveau" étend "Lancer une partie".** Il n'a lieu qu'en mode normal.
- **"Entrer un code de niveau".** Il reprend la suggestion du sujet : repartir directement du dernier niveau réussi.

**Scénario du cas "Se déplacer".**

| Étape | Scénario nominal |
|---|---|
| 1 | Le joueur appuie sur une flèche (ou la maintient). |
| 2 | Le système vérifie la case visée : elle est libre. |
| 3 | Le personnage glisse jusqu'à la case suivante, le compteur de coups augmente. |
| 4 | L'écran est mis à jour en continu. |

| Variante | Scénario alternatif |
|---|---|
| 1a | Le personnage glisse encore vers sa case : la touche est gardée, le pas part dès qu'il est arrivé. |
| 2a | Mur : rien ne bouge, compteur inchangé, retour "bloqué" (secousse + son). |
| 2b | Caisse devant, case derrière libre : la caisse avance aussi (extension "Pousser une caisse"). |
| 2c | Caisse devant, mur ou caisse derrière : bloqué, comme 2a. |
| 3a | Toutes les caisses sont rangées : niveau réussi, la porte s'ouvre, écran de fin. |
| 3b | (bonus) Le joueur entre dans une zone sombre : les smilers avancent vers lui très lentement. Pointés par la lampe, ils disparaissent ; s'ils le touchent, la partie est perdue. |

### 2.2 Diagrammes de classes

#### Modèle du jeu

![Modèle du jeu](diagrammes/modele.svg)

**Justification.** Le sujet demande une application "la plus indépendante possible de l'interface graphique". Ce diagramme regroupe donc toutes les règles du jeu en C++ standard, sans aucune classe Qt. On pourrait remplacer l'interface (console, autre bibliothèque) sans modifier ces classes.

**Commentaires.**

| Classe | Responsabilité |
|---|---|
| `Partie` | Une partie sur un niveau : compteurs (un coup = un déplacement ou une poussée, définition du sujet), temps, état (en cours, gagnée, perdue), annulation, recommencer. Reçoit le temps écoulé (`mettreAJour(dt)`) et la cible de la lampe (`viser()`). |
| `Historique` | Pile des états précédents, pour annuler. |
| `EtatNiveau` | "Photo" de ce qui bouge : positions du joueur, des caisses, des smilers, et état des trous. |
| `Niveau` | Applique les règles. C'est la seule classe qui voit à la fois la grille et les objets mobiles. Fait aussi avancer le temps réel : animation, smilers, lampe, contact. |
| `Map` | Grille des cases fixes et zones. Elle ne stocke pas les objets mobiles. |
| `Case` et ses filles | Comportement de chaque type de case : traversable ? peut recevoir une caisse ? |
| `ObjetMobile` et ses filles | Objets qui bougent. `pos` est la case logique (règles), `posAffichee` la position continue (animation fluide). |
| `Lampe` (bonus) | Direction du faisceau, ouverture, portée ; dit si un point est dans le faisceau. |
| `Smiler` (bonus) | Créature des zones sombres : poursuit lentement le joueur, disparaît après une exposition à la lampe. |
| `Position`, `Vecteur` | Une case (entiers) et un point continu (réels, en cases). |

**Choix principaux.**
- **Aucune information n'est stockée deux fois.** La position d'un objet n'est connue que par l'objet. "Caisse sur cible" est calculé, jamais stocké.
- **Héritage pour les cases.** Chaque type répond différemment à `estTraversable()`, `accepteCaisse()` et `recevoirCaisse()`. Ajouter un type de case ne demande pas de modifier `Niveau`. L'énumération `TypeCase` ne sert qu'à la vue, pour choisir l'image.
- **Victoire** (`Niveau::estResolu()`) : toutes les caisses sont rangées sur des cibles, comme dans le sujet. La `Sortie` est un décor : la porte s'ouvre à l'écran quand le niveau est réussi.
- **Temps réel sans changer le principe du jeu.** Les règles restent sur la grille (`Position`) : une poussée, un coup, case par case. Le temps réel ne concerne que l'affichage fluide (`posAffichee`) et les smilers. `Partie::jouer()` est refusé tant que le joueur glisse encore vers sa case.
- **Annulation.** On empile une copie de l'état avant chaque coup réussi. C'est plus simple et plus sûr que de "défaire" un coup, et cela restaure aussi la position des smilers.
- **Bonus.** `Trou`, `Zone`, `Lampe` et `Smiler` s'ajoutent sans changer le principe du jeu. Ils ne seront réalisés qu'après la version minimale, si la MOA les valide.

#### Architecture Qt

![Architecture Qt](diagrammes/architecture.svg)

**Justification.** Ce diagramme montre comment l'interface Qt (imposée par le sujet) s'organise autour du modèle, selon une séparation modèle / vue / contrôleur.

**Commentaires.**
- **Paquet `Modele`.** Classes C++ pures : partie, modes de jeu, chargement des niveaux, progression, scores, paramètres.
- **Paquet `Interface`.**
  - `FenetrePrincipale` (une `QMainWindow`) contient une pile d'écrans (`QStackedWidget`).
  - Chaque écran est un `QWidget`.
  - `VueJeu` dessine le plateau et le faisceau de la lampe avec `QPainter`. Elle convertit aussi la position de la souris (pixels) en coordonnées de cases.
- **Vue.** Les widgets et `VueJeu`.
- **Contrôleur.** Les gestionnaires d'événements Qt de `EcranJeu` :
  - `keyPressEvent` et `keyReleaseEvent` (touches maintenues) ;
  - `mouseMoveEvent` (lampe, avec `setMouseTracking(true)`) ;
  - `onTic()`, appelé par un `QTimer` toutes les 16 ms ;
  - les slots des boutons.
  Ils n'appellent que les méthodes publiques de `Partie`, puis `update()` pour redessiner.
- **Erreurs.** `ChargeurNiveau` lance une `ErreurNiveau` si un fichier est absent ou invalide. `FenetrePrincipale` l'attrape et affiche le message : le jeu ne plante jamais.

### 2.3 Diagrammes de séquence

#### Jouer un coup

![Séquence : jouer un coup](diagrammes/sequence-coup.svg)

**Justification.** C'est l'opération centrale du jeu. Le diagramme montre la répartition des rôles entre l'écran, la partie et le niveau.

**Commentaires.**
- `EcranJeu` reçoit la touche et appelle `Partie::jouer()`.
- Si le joueur glisse encore vers sa case, le coup est refusé et réessayé au tic suivant (touche maintenue).
- `Partie` enregistre l'état avant le coup. Elle ne l'empile que si le coup a eu lieu.
- `Niveau` décide :
  - en interrogeant la case visée (`estTraversable()`) ;
  - s'il y a une caisse, en interrogeant la case derrière (`accepteCaisse()`, puis `recevoirCaisse()`).
- Un coup refusé ne change ni l'état ni les compteurs.

#### Boucle temps réel (lampe, smilers)

![Séquence : boucle temps réel](diagrammes/sequence-temps-reel.svg)

**Justification.** Avec le temps réel, le jeu évolue même quand le joueur n'appuie sur rien. Ce diagramme montre ce qui se passe à chaque image, et comment la souris oriente la lampe.

**Commentaires.**
- Le modèle ne reçoit que deux choses de l'interface :
  - un temps écoulé `dt` (en secondes) ;
  - une cible de lampe en coordonnées de cases.
  Il ne dépend donc ni de Qt ni de la fréquence d'affichage.
- Les smilers ne bougent que si le joueur est dans le noir. Ils suivent le plus court chemin dans les cases sombres (parcours en largeur), à vitesse très lente.
- Un smiler dans le faisceau, et non caché par un mur ou une caisse, accumule de l'exposition. Il disparaît au bout de 0,6 s.
- Le contact avec un smiler fait perdre la partie.

#### Charger un niveau

![Séquence : charger un niveau](diagrammes/sequence-chargement.svg)

**Justification.** Le chargement est l'endroit où une erreur extérieure (fichier absent ou mal écrit) peut survenir. Ce diagramme montre comment elle est traitée sans plantage.

**Commentaires.** La validation est faite dans le modèle (`ChargeurNiveau::valider()`). L'interface ne fait qu'afficher le message de l'exception.

### 2.4 Autres diagrammes

#### États d'une partie

![États d'une partie](diagrammes/etats-partie.svg)

**Commentaire.** Une fois la partie gagnée, `jouer()` et `annuler()` sont refusés. La victoire ne peut donc pas être détectée deux fois. La pause n'est pas un état de `Partie` : l'interface arrête simplement le minuteur.

#### États d'un smiler (bonus)

![États d'un smiler](diagrammes/etats-smiler.svg)

**Commentaire.** Le smiler attend tant que le joueur est hors du noir. Il le poursuit dès qu'il y entre. La lampe le fait passer dans l'état exposé, puis disparu. Valeurs proposées, à régler en jouant : 0,45 case par seconde, 0,6 s d'exposition.

#### Navigation entre écrans

![Navigation entre écrans](diagrammes/navigation.svg)

**Commentaire.** Ce diagramme reprend nos maquettes papier. Chaque état est un widget de la pile de `FenetrePrincipale`.

## 3. Programmation du logiciel

> **Prévisionnel.** À mettre à jour avec le code réel.

### 3.1 Arborescence du projet (prévue)

```
ProjetMonSokoban/
    MonSokoban.pro            projet Qt (qmake)
    src/
        main.cpp
        modele/               C++ standard, aucune dépendance à Qt
            types             Position, Vecteur, Direction, TypeCase, ResultatCoup, EtatPartie
            cases             Case, Sol, Mur, Cible, Sortie, Trou
            objets            ObjetMobile, Personnage, Caisse, Smiler, Lampe
            jeu               Map, Zone, Niveau, EtatNiveau, Historique, Partie
            donnees           ModeDeJeu (et filles), ChargeurNiveau, ErreurNiveau,
                              Progression, TableauScores, Parametres
        interface/            Qt
            FenetrePrincipale
            EcranMenu, EcranChoixNiveau, EcranJeu, EcranFin,
            EcranScores, EcranParametres, EcranAide
            VueJeu, Audio
    niveaux/                  niveau01.txt, niveau02.txt, ...
    ressources/               images (sprites PNG), sons, ressources.qrc
    tests/                    tests unitaires du modèle, tests/niveaux/
    docs/                     manuels, rapport, diagrammes, maquettes
```

Les sauvegardes sont écrites à l'exécution dans `sauvegardes/`, à côté de l'exécutable.

### 3.2 Écrans, contrôles et gestionnaires d'événements (prévus)

Maquettes numériques (version numérisée des maquettes papier) :

| | |
|---|---|
| ![Menu principal](maquettes/menu.png) Menu principal | ![Choix du niveau](maquettes/niveaux.png) Choix du niveau |
| ![Écran de jeu](maquettes/jeu.png) Écran de jeu | ![Pause](maquettes/pause.png) Pause |
| ![Niveau réussi](maquettes/victoire.png) Niveau réussi | ![Game Over](maquettes/gameover.png) Game Over (bonus) |

Les autres écrans (choix du mode, code niveau, scores, paramètres, aide) sont dans `docs/maquettes/`.

**Contrôles prévus**, repris des maquettes :

| Écran | Contrôle | Type Qt | Gestionnaire d'événement |
|---|---|---|---|
| Menu principal | `btnJouer` | QPushButton | `onJouer()` |
| Menu principal | `btnCodeNiveau` | QPushButton | `onCodeNiveau()` |
| Menu principal | `btnScores` | QPushButton | `onScores()` |
| Menu principal | `btnParametres` | QPushButton | `onParametres()` |
| Menu principal | `btnAide` | QPushButton | `onAide()` |
| Menu principal | `btnQuitter` | QPushButton | `onQuitter()` |
| Menu principal | `btnCredits` | QPushButton | `onCredits()` |
| Choix du mode | `btnModeNormal` | QPushButton | `onModeNormal()` |
| Choix du mode | `btnModeInfini` | QPushButton | `onModeInfini()` |
| Choix du mode | `btnModeCustom` | QPushButton | `onModeCustom()` |
| Choix du mode | `btnPrecedent` | QPushButton | `onPrecedent()` |
| Choix du niveau | `grilleNiveaux` | QGridLayout de QPushButton | `onNiveauChoisi(int)` |
| Choix du niveau | `btnPrecedent` | QPushButton | `onPrecedent()` |
| Écran de jeu | `btnMenu` | QPushButton | `onPause()` |
| Écran de jeu | `lblInfos` | QLabel | `mis à jour par onTic()` |
| Écran de jeu | `miniCarte` | QWidget | `bonus` |
| Écran de jeu | `(clavier et souris)` | QKeyEvent / QMouseEvent | `keyPressEvent(), mouseMoveEvent()` |
| Écran de jeu | `btnAnnuler` | QPushButton | `onAnnuler()` |
| Écran de jeu | `btnRecommencer` | QPushButton | `onRecommencer()` |
| Pause | `btnMenu` | QPushButton | `onPause()` |
| Pause | `lblInfos` | QLabel | `mis à jour par onTic()` |
| Pause | `miniCarte` | QWidget | `bonus` |
| Pause | `(clavier et souris)` | QKeyEvent / QMouseEvent | `keyPressEvent(), mouseMoveEvent()` |
| Pause | `btnAnnuler` | QPushButton | `onAnnuler()` |
| Pause | `btnRecommencer` | QPushButton | `onRecommencer()` |
| Pause | `btnReprendre` | QPushButton | `onReprendre()` |
| Pause | `btnRecommencerPause` | QPushButton | `onRecommencer()` |
| Pause | `btnParametresPause` | QPushButton | `onParametres()` |
| Pause | `btnQuitterPartie` | QPushButton | `onQuitterPartie()` |
| Niveau réussi | `lblMessage` | QLabel |  |
| Niveau réussi | `lblCode` | QLabel |  |
| Niveau réussi | `champNom` | QLineEdit | `bonus` |
| Niveau réussi | `btnEnregistrer` | QPushButton | `onEnregistrerScore()` |
| Niveau réussi | `btnRejouer` | QPushButton | `onRejouer()` |
| Niveau réussi | `btnSuivant` | QPushButton | `onSuivant()` |
| Niveau réussi | `btnRetourMenu` | QPushButton | `onMenu()` |
| Game Over (bonus smilers) | `btnMenu` | QPushButton | `onPause()` |
| Game Over (bonus smilers) | `lblInfos` | QLabel | `mis à jour par onTic()` |
| Game Over (bonus smilers) | `miniCarte` | QWidget | `bonus` |
| Game Over (bonus smilers) | `(clavier et souris)` | QKeyEvent / QMouseEvent | `keyPressEvent(), mouseMoveEvent()` |
| Game Over (bonus smilers) | `btnAnnuler` | QPushButton | `onAnnuler()` |
| Game Over (bonus smilers) | `btnRecommencer` | QPushButton | `onRecommencer()` |
| Game Over (bonus smilers) | `lblMessage` | QLabel |  |
| Game Over (bonus smilers) | `btnAnnulerFin` | QPushButton | `onAnnuler()` |
| Game Over (bonus smilers) | `btnRejouer` | QPushButton | `onRejouer()` |
| Game Over (bonus smilers) | `btnRetourMenu` | QPushButton | `onMenu()` |
| Code niveau | `champCode` | QLineEdit (QInputDialog) |  |
| Code niveau | `btnAnnulerCode` | QPushButton | `reject()` |
| Code niveau | `btnValiderCode` | QPushButton | `accept()` |
| Scores | `choixNiveau` | QComboBox | `onNiveauChange(int)` |
| Scores | `tableScores` | QTableWidget |  |
| Scores | `btnRetour` | QPushButton | `onRetour()` |
| Paramètres | `curseurVolume` | QSlider | `onVolume(int)` |
| Paramètres | `caseSons` | QCheckBox | `onSons(bool)` |
| Paramètres | `choixSkin` | QComboBox | `onSkin(int)` |
| Paramètres | `btnRetour` | QPushButton | `onRetour()` |
| Aide | `texteAide` | QTextBrowser |  |
| Aide | `btnRetour` | QPushButton | `onRetour()` |

**Touches et souris en jeu.**

| Entrée | Action |
|---|---|
| Flèches (ou ZQSD) | se déplacer ; maintenir pour avancer en continu |
| Souris | orienter la lampe torche (bonus) |
| U ou Ctrl+Z | annuler |
| R | recommencer |
| Échap | pause ou retour |

### 3.3 Format des fichiers

**Niveaux.** Un fichier texte par niveau, au format Sokoban courant.
- La première ligne est `;` suivi du nom du niveau.
- Symboles classiques :
  - `#` mur, espace sol, `.` cible ;
  - `$` caisse, `*` caisse sur cible ;
  - `@` joueur, `+` joueur sur cible ;
  - `E` porte de sortie (décor).
- Symboles bonus :
  - `O` trou, `S` smiler ;
  - lignes `ZONE SOMBRE ligne colonne largeur hauteur` après la grille.

```
; Le hall
#######E#
#   .   #
# $ @ $ #
#   .   #
#########
```

**Validation au chargement.**
- caractères connus ;
- taille maximale 30 x 20 ;
- exactement un joueur ;
- autant de caisses que de cibles (+ trous) ;
- plateau fermé ;
- smilers uniquement dans des zones sombres.

**Sauvegardes** (texte, dans `sauvegardes/`) :
- `progression.txt` : dernier niveau réussi ;
- `scores.txt` : une ligne `niveau;nom;coups;temps` par score ;
- `parametres.txt` : lignes `cle=valeur`.

### 3.4 Points importants du code

*À rédiger pendant le développement.* Points prévus :
- l'algorithme de `Niveau::deplacerJoueur()` ;
- la boucle temps réel : `QTimer`, calcul de `dt`, animation de `posAffichee` ;
- la poursuite des smilers : plus court chemin dans les cases sombres ;
- la lampe : test "point dans le cône" et visibilité (murs, caisses) ;
- l'annulation par pile d'états ;
- la validation d'un niveau (dont le test "plateau fermé") ;
- le calcul de la taille des cases pour que le niveau tienne dans la fenêtre ;
- les tests unitaires du modèle (avec un `dt` fixe pour le temps réel).
