# MonSokoban : manuel développeur

> **Brouillon.** La partie 2 (analyse et conception) est rédigée. La partie 3 décrit l'organisation **prévue** du code : elle sera complétée pendant le développement.
> Les diagrammes sont dans `docs/diagrammes/` (SVG, générés depuis `conception-app/`).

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

**Justification.** Ce diagramme délimite ce que l'application doit permettre, du point de vue de l'utilisateur. Il sert de liste de contrôle pour l'interface : chaque cas correspond à un bouton, une touche ou un écran.

**Commentaires.**
- **Acteurs.** Le *Joueur* est l'acteur principal. Le *Créateur de niveaux* n'existe que si l'éditeur (bonus) est réalisé. C'est une spécialisation du joueur : il peut aussi jouer.
- **"Pousser une caisse" étend "Se déplacer".** Le joueur ne choisit pas de pousser : il se déplace, et la poussée n'a lieu que si une caisse est devant lui.
- **"Lancer une partie" inclut "Choisir le mode de jeu".** Ce choix est fait à chaque lancement.
- **"Choisir un niveau" étend "Lancer une partie".** Il n'a lieu qu'en mode normal.
- **"Entrer un code de niveau".** Il reprend la suggestion du sujet : repartir directement du dernier niveau réussi.

**Scénario du cas "Se déplacer".**

| Étape | Scénario nominal |
|---|---|
| 1 | Le joueur appuie sur une flèche. |
| 2 | Le système vérifie la case visée : elle est libre. |
| 3 | Le personnage avance d'une case, le compteur de coups augmente. |
| 4 | L'écran est mis à jour. |

| Variante | Scénario alternatif |
|---|---|
| 2a | Mur : rien ne bouge, compteur inchangé, retour "bloqué" (secousse + son). |
| 2b | Caisse devant, case derrière libre : la caisse avance aussi (extension "Pousser une caisse"). |
| 2c | Caisse devant, mur ou caisse derrière : bloqué, comme 2a. |
| 3a | Toutes les caisses sont rangées : niveau réussi, la porte s'ouvre, écran de fin. |

### 2.2 Diagrammes de classes

#### Modèle du jeu

![Modèle du jeu](diagrammes/modele.svg)

**Justification.** Le sujet demande une application "la plus indépendante possible de l'interface graphique". Ce diagramme regroupe donc toutes les règles du jeu en C++ standard, sans aucune classe Qt. On pourrait remplacer l'interface (console, autre bibliothèque) sans modifier ces classes.

**Commentaires.**

| Classe | Responsabilité |
|---|---|
| `Partie` | Une partie sur un niveau : compteurs (un coup = un déplacement ou une poussée, définition du sujet), temps, état (en cours, gagnée, perdue), annulation, recommencer. |
| `Historique` | Pile des états précédents, pour annuler. |
| `EtatNiveau` | "Photo" de ce qui bouge : positions du joueur, des caisses, des parasites, et état des trous. |
| `Niveau` | Applique les règles. C'est la seule classe qui voit à la fois la grille et les objets mobiles. |
| `Map` | Grille des cases fixes et zones. Elle ne stocke pas les objets mobiles. |
| `Case` et ses filles | Comportement de chaque type de case : traversable ? peut recevoir une caisse ? |
| `ObjetMobile` et ses filles | Objets qui bougent : chacun connaît sa position. |

**Choix principaux.**
- **Aucune information n'est stockée deux fois.** La position d'un objet n'est connue que par l'objet. "Caisse sur cible" est calculé, jamais stocké.
- **Héritage pour les cases.** Chaque type répond différemment à `estTraversable()`, `accepteCaisse()` et `recevoirCaisse()`. Ajouter un type de case ne demande pas de modifier `Niveau`. L'énumération `TypeCase` ne sert qu'à la vue, pour choisir l'image.
- **Victoire** (`Niveau::estResolu()`) : toutes les caisses sont rangées sur des cibles, comme dans le sujet. La `Sortie` est un décor : la porte s'ouvre à l'écran quand le niveau est réussi.
- **Annulation.** On empile une copie de l'état avant chaque coup réussi. C'est plus simple et plus sûr que de "défaire" un coup.
- **Bonus** (`"bonus"`). `Trou`, `Zone` et `ObjetParasite` s'ajoutent sans changer le principe du jeu. Ils ne seront réalisés qu'après la version minimale, si la MOA les valide.

#### Architecture Qt

![Architecture Qt](diagrammes/architecture.svg)

**Justification.** Ce diagramme montre comment l'interface Qt (imposée par le sujet) s'organise autour du modèle, selon une séparation modèle / vue / contrôleur.

**Commentaires.**
- **Paquet `Modele`.** Classes C++ pures : partie, modes de jeu, chargement des niveaux, progression, scores, paramètres.
- **Paquet `Interface`.**
  - `FenetrePrincipale` (une `QMainWindow`) contient une pile d'écrans (`QStackedWidget`).
  - Chaque écran est un `QWidget`.
  - `VueJeu` dessine le plateau avec `QPainter`.
- **Vue.** Les widgets et `VueJeu`.
- **Contrôleur.** Les gestionnaires d'événements Qt (`keyPressEvent`, slots `on...()`). Ils n'appellent que les méthodes publiques de `Partie`, puis `update()` pour redessiner.
- **Erreurs.** `ChargeurNiveau` lance une `ErreurNiveau` si un fichier est absent ou invalide. `FenetrePrincipale` l'attrape et affiche le message : le jeu ne plante jamais.

### 2.3 Diagrammes de séquence

#### Jouer un coup

![Séquence : jouer un coup](diagrammes/sequence-coup.svg)

**Justification.** C'est l'opération centrale du jeu. Le diagramme montre la répartition des rôles entre l'écran, la partie et le niveau.

**Commentaires.**
- `EcranJeu` reçoit la touche, appelle `Partie::jouer()`, puis redessine.
- `Partie` enregistre l'état avant le coup. Elle ne l'empile que si le coup a eu lieu.
- `Niveau` décide :
  - en interrogeant la case visée (`estTraversable()`) ;
  - s'il y a une caisse, en interrogeant la case derrière (`accepteCaisse()`, puis `recevoirCaisse()`).
- Un coup refusé ne change ni l'état ni les compteurs.

#### Charger un niveau

![Séquence : charger un niveau](diagrammes/sequence-chargement.svg)

**Justification.** Le chargement est l'endroit où une erreur extérieure (fichier absent ou mal écrit) peut survenir. Ce diagramme montre comment elle est traitée sans plantage.

**Commentaires.** La validation est faite dans le modèle (`ChargeurNiveau::valider()`). L'interface ne fait qu'afficher le message de l'exception.

### 2.4 Autres diagrammes

#### États d'une partie

![États d'une partie](diagrammes/etats-partie.svg)

**Commentaire.** Une fois la partie gagnée, `jouer()` et `annuler()` sont refusés. La victoire ne peut donc pas être détectée deux fois. La pause n'est pas un état de `Partie` : elle relève de l'interface.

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
            types             Position, Direction, TypeCase, ResultatCoup, EtatPartie
            cases             Case, Sol, Mur, Cible, Sortie, Trou
            objets            ObjetMobile, Personnage, Caisse, ObjetParasite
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
    docs/                     manuels, rapport, diagrammes
```

Les sauvegardes sont écrites à l'exécution dans `sauvegardes/`, à côté de l'exécutable.

### 3.2 Écrans, contrôles et gestionnaires d'événements (prévus)

| Écran | Contrôle (nom) | Type Qt | Événement | Gestionnaire |
|---|---|---|---|---|
| Menu | `btnJouer` | QPushButton | clicked | `EcranMenu::onJouer()` |
| Menu | `btnCodeNiveau` | QPushButton | clicked | `EcranMenu::onCodeNiveau()` (boîte de saisie) |
| Menu | `btnScores` | QPushButton | clicked | `EcranMenu::onScores()` |
| Menu | `btnParametres` | QPushButton | clicked | `EcranMenu::onParametres()` |
| Menu | `btnAide` | QPushButton | clicked | `EcranMenu::onAide()` |
| Menu | `btnCredits` | QPushButton | clicked | `EcranMenu::onCredits()` |
| Menu | `btnQuitter` | QPushButton | clicked | `EcranMenu::onQuitter()` |
| Choix du niveau | boutons de la grille `grilleNiveaux` | QPushButton | clicked | `EcranChoixNiveau::onNiveauChoisi(int)` |
| Choix du niveau | `btnPrecedent` | QPushButton | clicked | `EcranChoixNiveau::onPrecedent()` |
| Jeu | (clavier) | QKeyEvent | appui sur une touche | `EcranJeu::keyPressEvent()` |
| Jeu | `btnAnnuler` | QPushButton | clicked | `EcranJeu::onAnnuler()` |
| Jeu | `btnRecommencer` | QPushButton | clicked | `EcranJeu::onRecommencer()` |
| Jeu | `btnMenu` (engrenage) | QPushButton | clicked | `EcranJeu::onPause()` |
| Jeu | `minuteur` | QTimer | timeout | `EcranJeu::onTic()` |
| Jeu (pause) | `btnReprendre`, `btnQuitterPartie` | QPushButton | clicked | `EcranJeu::onReprendre()`, `onQuitterPartie()` |
| Fin | `btnSuivant`, `btnRejouer`, `btnRetourMenu` | QPushButton | clicked | `EcranFin::onSuivant()`, `onRejouer()`, `onMenu()` |
| Fin (bonus) | `champNom`, `btnEnregistrer` | QLineEdit, QPushButton | clicked | `EcranFin::onEnregistrerScore()` |
| Paramètres | `curseurVolume` | QSlider | valueChanged | `EcranParametres::onVolume(int)` |
| Paramètres | `choixSkin` | QComboBox | currentIndexChanged | `EcranParametres::onSkin(int)` |
| Scores, Aide, Paramètres | `btnRetour` | QPushButton | clicked | `onRetour()` |

**Touches du jeu.**

| Touche | Action |
|---|---|
| Flèches (ou ZQSD) | se déplacer |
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
  - `O` trou, `P` parasite ;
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
- plateau fermé.

**Sauvegardes** (texte, dans `sauvegardes/`) :
- `progression.txt` : dernier niveau réussi ;
- `scores.txt` : une ligne `niveau;nom;coups;temps` par score ;
- `parametres.txt` : lignes `cle=valeur`.

### 3.4 Points importants du code

*À rédiger pendant le développement.* Points prévus :
- l'algorithme de `Niveau::deplacerJoueur()` ;
- l'annulation par pile d'états ;
- la validation d'un niveau (dont le test "plateau fermé") ;
- le calcul de la taille des cases pour que le niveau tienne dans la fenêtre ;
- les tests unitaires du modèle.
