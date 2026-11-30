# MonSokoban : dossier de conception

Décisions du binôme pour les 50 questions de conception (`Resources/Sokoban_questions_conception.pdf`), dans le cadre du sujet (`docs/Projet_UML_C++_2026_2027.pdf`).

Avancement : 6 décidées, 42 proposées (à valider), 2 à compléter.

## 1. Organisation du groupe et du projet

### Q1. Qui occupe quel rôle (chef de projet, responsable conception, développeur, testeur) et ces rôles changent-ils au cours du projet ?

*Statut : à compléter*

Projet en binôme (imposé par le sujet).  
Proposition : [Nom 1] = chef de projet + responsable conception (UML, dossier) ; [Nom 2] = responsable développement (modèle C++, interface Qt). Les deux développent.  
Tests croisés : chacun teste le code de l'autre, jamais le sien.  
Rôles fixes pendant tout le projet ; on refait le point à chaque réunion avec la MOA.

### Q2. Quel outil partagé utilisez-vous pour le code (Git, GitHub, GitLab) et quelles règles de branches et de commits adoptez-vous ?

*Statut : proposé, à valider*

Git + GitHub, dépôt https://github.com/Alaxouche/Backroom-Sokoban.  
Branche main toujours compilable ; une branche par fonctionnalité (ex. modele-deplacement, ecran-menu) ; fusion après relecture par l'autre membre.  
Commits courts, au présent : "ajoute la poussée de caisse".  
Le rendu final reste le dossier ProjetMonSokoban sur l'ENT (Git ne remplace pas ce rendu).

### Q3. Comment découpez-vous le projet en tâches, et comment suivez-vous leur avancement (tableau Kanban, liste partagée) ?

*Statut : proposé, à valider*

Une tâche = une fonctionnalité testable en une séance au plus. Découpage de départ : la liste "version minimale" (Q11), puis les bonus.  
Suivi sur un tableau Kanban GitHub Projects (À faire / En cours / À relire / Fini). Le Gantt (diagramme "Planning") est mis à jour à chaque réunion MOA.

Diagrammes : "Planning (Gantt)" (docs/diagrammes/planning.svg).

### Q4. Quelles sont les dates des livrables, et quel planning à rebours en déduisez-vous ?

*Statut : proposé, à valider*

Rendu unique (documents + code) : dimanche 21 février 2027, 23h59, dossier ProjetMonSokoban sur l'ENT, bloqué à minuit (retard = 0).  
À rebours : 21/02 rendu (viser le 20/02) ; 14/02 gel des fonctionnalités, ensuite seulement tests, corrections et documents ; 31/01 version minimale terminée ; 10/01 modèle + tests unitaires ; 13/12 conception validée par la MOA.  
Dates des réunions MOA (séances de TD/TP) et des vacances à reporter dans le Gantt.

Diagrammes : "Planning (Gantt)" (docs/diagrammes/planning.svg).

### Q5. Comment prenez-vous une décision en cas de désaccord dans le groupe ?

*Statut : proposé, à valider*

Chacun donne ses arguments (5 minutes max). En binôme, pas de vote possible : le responsable du domaine tranche (conception -> responsable conception, code -> responsable développement). Si le désaccord touche au sujet ou aux règles, on pose la question à la MOA (M. de Vaulx) en séance. Toute décision est notée dans ce dossier.

### Q6. Quel langage et quelle bibliothèque graphique utilisez-vous (imposés ou choisis), et pourquoi ?

*Statut : décidé*

Imposés par le sujet : UML pour la modélisation, C++ pour le code, API Qt pour l'interface graphique.  
Nos choix dans ce cadre : Qt Widgets (QMainWindow, QStackedWidget pour les écrans, dessin du plateau dans paintEvent avec QPainter), Qt Multimedia pour les sons et la musique. Le modèle reste en C++ standard (aucune classe Qt) pour être indépendant de l'interface, comme le demande le sujet.

Diagrammes : "Classes - architecture Qt (MVC)" (docs/diagrammes/architecture.svg).

## 2. Cahier des charges : besoins et règles

### Q7. Qui est l'utilisateur visé (débutant, joueur habitué) et qu'attend-il du jeu ?

*Statut : proposé, à valider*

Utilisateur néophyte (le manuel utilisateur lui est destiné, d'après le sujet) jusqu'au joueur habitué.  
Il attend : des règles comprises en une minute (aide intégrée, premiers niveaux très simples), une difficulté qui monte, des parties courtes, et une ambiance originale (thème Backrooms : couloirs jaunes, néons, pixel art).

### Q8. Quelles règles exactes implémentez-vous : pousser une seule caisse à la fois, ne jamais tirer, impossibilité de pousser deux caisses alignées ?

*Statut : décidé*

Règles du sujet, sans les remettre en cause : le personnage se déplace d'une case dans les 4 directions ; il pousse une seule caisse à la fois ; il ne tire jamais ; il ne peut pas pousser une caisse contre un mur ou une autre caisse (donc jamais deux caisses alignées). Un coup = un déplacement ou une poussée.  
Temps réel : l'affichage est fluide (le personnage glisse d'une case à l'autre, une touche maintenue enchaîne les pas), mais les règles et le compteur restent case par case.  
Ajouts du thème, en bonus et sans changer le principe (à faire valider par la MOA) :  
- lampe torche orientée avec la souris ;  
- smilers : ils ne se déplacent que dans les zones sombres. Dès que le joueur y entre, ils avancent vers lui très lentement, jusqu'à le toucher (partie perdue) ou être pris dans le faisceau de la lampe (ils disparaissent) ;  
- trou : infranchissable ; une caisse poussée dedans le bouche et disparaît.  
La sortie est un simple décor : la porte s'ouvre à l'écran quand le niveau est réussi.

### Q9. Quelle est la condition de victoire précise : toutes les caisses sur des cibles, ou toutes les cibles couvertes ? Que se passe-t-il si leur nombre diffère ?

*Statut : décidé*

Comme dans le sujet : le niveau est réussi quand toutes les caisses sont rangées sur des cibles (méthode Niveau::estResolu()).  
Un niveau doit avoir autant de caisses que de cibles (+ une caisse par trou si le bonus Trou est utilisé). Sinon, il est refusé au chargement avec un message (Q35).

Diagrammes : "Classes - modèle du jeu" (docs/diagrammes/modele.svg), "États d'une partie" (docs/diagrammes/etats-partie.svg).

### Q10. Le jeu détecte-t-il une situation bloquée (caisse coincée dans un coin hors cible) ou laisse-t-il le joueur recommencer de lui-même ?

*Statut : proposé, à valider*

Version minimale : comme le sujet ("il peut recommencer le niveau"), pas de détection. Les boutons Annuler et Recommencer sont toujours visibles, avec leurs touches U et R.  
Bonus : détecter une caisse coincée dans un coin hors cible et afficher "Caisse bloquée : R pour recommencer".

### Q11. Quelles fonctionnalités sont obligatoires (version minimale) et lesquelles sont optionnelles (bonus) ?

*Statut : proposé, à valider*

Version minimale (sujet) : application Qt "MonSokoban" ; règles du Sokoban ; au moins 2 niveaux en fichiers texte, de difficulté croissante ; compteur de coups (déplacements + poussées) ; niveau suivant quand le niveau est réussi ; recommencer ; menu, aide, paramètres ; thème graphique Backrooms.  
Bonus, par ordre de priorité (ceux cités par le sujet en premier) : 1. annuler (tout l'historique) ; 2. temps écoulé ; 3. code de fin de niveau pour reprendre au dernier niveau réussi ; 4. tableau des scores ; 5. déplacement fluide en temps réel ; 6. zones sombres et lampe torche orientée à la souris ; 7. smilers et écran Game Over ; 8. éditeur de niveaux ; 9. trous ; 10. skins ; 11. mode infini (génération procédurale) ; 12. sauvegarde en cours de partie, vidéo de fond.

### Q12. Proposez-vous une annulation de coup ? Sur un seul coup ou sur tout l'historique ?

*Statut : proposé, à valider*

Oui (bonus n°1, très utile et simple) : sur tout l'historique, grâce à une pile d'états.  
Option "monnaie" (cahier des charges) : nombre d'annulations limité par niveau. Une annulation ne retire pas le coup du compteur (sinon le score "moins de coups possible" n'aurait plus de sens).

Diagrammes : "Classes - modèle du jeu" (docs/diagrammes/modele.svg).

### Q13. Le jeu compte-t-il les déplacements, les poussées, le temps ? Y a-t-il un score ou un classement ?

*Statut : proposé, à valider*

Compteur de coups (un coup = un déplacement ou une poussée, définition du sujet) + compteur de poussées à part. Temps écoulé (bonus suggéré par le sujet).  
Score d'un niveau = nombre de coups (moins = mieux), départagé par le temps. Classement : 10 meilleurs scores par niveau, avec un nom (bonus).

### Q14. Combien de niveaux prévoyez-vous, comment la difficulté progresse-t-elle, et faut-il les débloquer dans l'ordre ?

*Statut : proposé, à valider*

Minimum 2 (cahier des charges), objectif 8 : 2 niveaux d'apprentissage (se déplacer, pousser), 4 niveaux classiques de plus en plus grands avec plus de caisses, 2 niveaux avec les éléments bonus (trous, zones sombres).  
Déblocage dans l'ordre ; le niveau atteint est sauvegardé. Un code affiché à la fin de chaque niveau permet de reprendre directement (suggestion du sujet).

### Q15. Le joueur peut-il sauvegarder une partie et la reprendre plus tard ?

*Statut : proposé, à valider*

Version minimale : la progression (dernier niveau réussi) est sauvegardée automatiquement, et le code de niveau permet aussi de reprendre.  
Bonus : sauvegarder une partie en cours (positions + compteurs) pour la reprendre au même coup.

### Q16. Quelles contraintes non fonctionnelles fixez-vous : systèmes visés, réactivité, taille maximale d'un niveau ?

*Statut : proposé, à valider*

Systèmes : ceux des salles de TP (Windows) et nos ordinateurs ; compilation avec Qt Creator.  
Temps réel : boucle d'environ 60 images par seconde (QTimer à 16 ms) ; réponse visible à une touche en moins de 100 ms ; un pas dure environ 0,15 s.  
Taille maximale d'un niveau : 30 x 20 cases. Fenêtre de 1280 x 720 minimum, redimensionnable.  
Robustesse : aucun plantage, même si un fichier de niveau est absent ou faux.

## 3. Cas d'utilisation et scénarios

### Q17. Quels sont les acteurs du système (joueur, éventuellement créateur de niveaux) ?

*Statut : proposé, à valider*

Joueur : acteur principal. Créateur de niveaux : seulement si l'éditeur (bonus) est fait ; c'est une spécialisation du joueur (il peut aussi jouer).

Diagrammes : "Cas d'utilisation" (docs/diagrammes/cas-utilisation.svg).

### Q18. Quels sont les cas d'utilisation principaux (lancer une partie, choisir un niveau, se déplacer, annuler, recommencer, quitter) ?

*Statut : proposé, à valider*

Lancer une partie (inclut : choisir le mode), choisir un niveau, entrer un code de niveau, se déplacer, pousser une caisse, annuler un coup, recommencer le niveau, mettre en pause, consulter les scores, modifier les paramètres, consulter l'aide, quitter. Bonus : créer / éditer un niveau.

Diagrammes : "Cas d'utilisation" (docs/diagrammes/cas-utilisation.svg).

### Q19. Pour le cas "se déplacer", quel est le scénario nominal et quels sont les scénarios alternatifs (mur, caisse bloquée, victoire) ?

*Statut : proposé, à valider*

Scénario nominal :  
1. Le joueur appuie sur une flèche (ou la maintient).  
2. Le système vérifie la case visée : elle est libre.  
3. Le personnage glisse jusqu'à la case suivante, le compteur de coups augmente.  
4. L'écran est mis à jour en continu.  
  
Scénarios alternatifs :  
1a. Le personnage glisse encore vers sa case : la touche est gardée, le pas part dès qu'il est arrivé.  
2a. Mur (ou trou non bouché) : rien ne bouge, le compteur ne change pas, retour "bloqué" (petite secousse + son).  
2b. Une caisse est devant et la case derrière est libre : la caisse avance aussi (extension "Pousser une caisse"), compteurs de coups et de poussées +1.  
2c. Une caisse est devant, mais derrière il y a un mur ou une autre caisse : bloqué, comme 2a.  
2d. (bonus) La caisse est poussée dans un trou : le trou se bouche, la caisse disparaît.  
3a. Toutes les caisses sont sur des cibles : niveau réussi, la porte de sortie s'ouvre, écran de fin (score, code du niveau suivant).  
3b. (bonus) Le joueur entre dans une zone sombre : les smilers avancent vers lui très lentement. S'il les pointe avec la lampe (souris), ils disparaissent ; si l'un d'eux le touche, partie perdue (écran Game Over).

Diagrammes : "Séquence - jouer un coup" (docs/diagrammes/sequence-coup.svg), "Séquence - boucle temps réel (lampe, smilers)" (docs/diagrammes/sequence-temps-reel.svg), "États d'un smiler (bonus)" (docs/diagrammes/etats-smiler.svg).

### Q20. "Pousser une caisse" est-il un cas d'utilisation à part ou une extension de "se déplacer" ?

*Statut : proposé, à valider*

Une extension ("extend") de "Se déplacer" : le joueur ne choisit pas de pousser, il se déplace, et la poussée n'a lieu que si une caisse est devant (condition d'extension).

Diagrammes : "Cas d'utilisation" (docs/diagrammes/cas-utilisation.svg).

### Q21. Quels diagrammes UML ajoutez-vous au diagramme de classes : cas d'utilisation, séquence d'un coup, états d'une partie ?

*Statut : décidé*

Le manuel développeur demandé par le sujet impose : cas d'utilisation, diagrammes de classes, diagrammes de séquences, et les autres diagrammes utiles.  
Nous fournissons : cas d'utilisation ; 2 diagrammes de classes (modèle, architecture Qt) ; 3 diagrammes de séquence (jouer un coup, boucle temps réel avec lampe et smilers, charger un niveau) ; états d'une partie ; états d'un smiler ; navigation entre écrans. Plus le Gantt pour le rapport et les maquettes numériques des écrans. Chaque diagramme est accompagné d'une justification et de commentaires (exigence du sujet).

Diagrammes : "Classes - modèle du jeu" (docs/diagrammes/modele.svg), "Classes - architecture Qt (MVC)" (docs/diagrammes/architecture.svg), "Cas d'utilisation" (docs/diagrammes/cas-utilisation.svg), "Séquence - jouer un coup" (docs/diagrammes/sequence-coup.svg), "Séquence - boucle temps réel (lampe, smilers)" (docs/diagrammes/sequence-temps-reel.svg), "Séquence - charger un niveau" (docs/diagrammes/sequence-chargement.svg), "États d'une partie" (docs/diagrammes/etats-partie.svg), "États d'un smiler (bonus)" (docs/diagrammes/etats-smiler.svg), "Navigation entre écrans" (docs/diagrammes/navigation.svg), "Planning (Gantt)" (docs/diagrammes/planning.svg).

## 4. Diagramme de classes et modèle

### Q22. Une caisse est-elle un objet à part entière (classe Caisse) ou un simple attribut d'une case ? Quels avantages et inconvénients pour chaque choix ?

*Statut : proposé, à valider*

Objet à part entière : Caisse hérite d'ObjetMobile.  
Avantages : elle a sa propre position, se déplace avec la même méthode que le personnage, peut disparaître (trou), et la grille ne contient que ce qui ne bouge jamais.  
Inconvénient : pour savoir si une case contient une caisse, il faut chercher dans la liste des caisses (méthode privée caisseEn). Avec un attribut de case, ce test serait direct, mais fixe et mobile seraient mélangés et l'annulation plus compliquée.

Diagrammes : "Classes - modèle du jeu" (docs/diagrammes/modele.svg).

### Q23. Est-ce le joueur qui connaît sa position, ou le plateau qui sait où se trouve le joueur ? Comment éviter de stocker la même information deux fois ?

*Statut : proposé, à valider*

Le joueur (comme chaque objet mobile) connaît sa position. La Map ne stocke que les cases fixes et ne sait pas où sont les objets. Chaque information n'est donc stockée qu'à un seul endroit.

Diagrammes : "Classes - modèle du jeu" (docs/diagrammes/modele.svg).

### Q24. Quelle classe applique les règles d'un déplacement : Partie, Plateau ou Joueur ? Pourquoi celle-là ?

*Statut : proposé, à valider*

Niveau (méthode deplacerJoueur), car c'est la seule classe qui voit à la fois la Map et tous les objets mobiles. Le Personnage ne connaît pas la map. Partie s'occupe de ce qui entoure le coup : historique, compteurs, victoire.

Diagrammes : "Classes - modèle du jeu" (docs/diagrammes/modele.svg), "Séquence - jouer un coup" (docs/diagrammes/sequence-coup.svg).

### Q25. Représentez-vous les types de cases par héritage (Mur, Sol, Cible héritant de Case) ou par une énumération ? Pourquoi ?

*Statut : proposé, à valider*

Héritage : Case (abstraite) -> Sol, Mur, Cible, Sortie (décor), Trou (bonus). Chaque type répond différemment à estTraversable(), accepteCaisse() et recevoirCaisse() ; ajouter un type (le trou) ne demande pas de modifier Niveau. C'est aussi l'occasion de montrer le polymorphisme attendu dans un projet de POO.  
L'énumération TypeCase sert uniquement à la vue pour choisir l'image à dessiner.

Diagrammes : "Classes - modèle du jeu" (docs/diagrammes/modele.svg).

### Q26. Comment représentez-vous les superpositions : caisse sur une cible, joueur sur une cible ?

*Statut : proposé, à valider*

Il n'y a pas de vraie superposition dans le modèle : la cible est une case fixe ; la caisse ou le joueur est un objet mobile qui a la même position. "Caisse sur cible" est calculé, jamais stocké. Dans les fichiers, on garde les symboles classiques * (caisse sur cible) et + (joueur sur cible).

Diagrammes : "Classes - modèle du jeu" (docs/diagrammes/modele.svg).

### Q27. Quelles multiplicités mettez-vous entre vos classes, et s'agit-il de compositions, d'agrégations ou de simples associations ?

*Statut : proposé, à valider*

Compositions (la partie possède, détruite avec le tout) : Partie compose 1 Niveau et 1 Historique ; Niveau compose 1 Map, 1 Personnage, 1..* Caisse, 0..* Smiler ; Personnage compose 1 Lampe ; Map compose nbL x nbC Case et 0..* Zone ; TableauScores compose 0..* Score.  
Associations simples : Map -> 0..* Trou (accès direct à des cases qu'elle possède déjà) ; FenetrePrincipale -> 1 ModeDeJeu (mode courant).  
Pas d'agrégation : aucun objet n'est partagé entre plusieurs propriétaires.

Diagrammes : "Classes - modèle du jeu" (docs/diagrammes/modele.svg), "Classes - architecture Qt (MVC)" (docs/diagrammes/architecture.svg).

### Q28. Quels attributs sont privés, et quelles méthodes doivent réellement être publiques ?

*Statut : proposé, à valider*

Tous les attributs sont privés, sauf la position d'ObjetMobile (protégée, utilisée par les classes filles) et les structures simples (Position, EtatNiveau, Score).  
Publiques : seulement ce que l'interface appelle (jouer, annuler, recommencer, getters de lecture pour le dessin). Les méthodes internes de Niveau (caisseEn, estOccupe, prochaineCaseVers, estVisible) sont privées.

Diagrammes : "Classes - modèle du jeu" (docs/diagrammes/modele.svg).

### Q29. Faut-il une classe Niveau distincte du Plateau, pour séparer la configuration de départ de l'état en cours ?

*Statut : proposé, à valider*

Non. La configuration de départ est le fichier texte, lu par ChargeurNiveau. L'état en cours est le Niveau (Map + objets). Pour recommencer, Partie garde une copie de l'état de départ (etatInitial, de type EtatNiveau). Une classe de plus n'apporterait rien.

Diagrammes : "Classes - modèle du jeu" (docs/diagrammes/modele.svg), "Séquence - charger un niveau" (docs/diagrammes/sequence-chargement.svg).

### Q30. Comment stockez-vous l'historique des coups pour permettre l'annulation (pile de coups, copie de l'état) ?

*Statut : proposé, à valider*

Pile de copies de l'état (classe Historique, pile d'EtatNiveau : positions du joueur, des caisses, des smilers (position et présence) et état des trous). Avant chaque coup réussi, Partie empile l'état précédent ; annuler() dépile et restaure.  
Plus simple et plus sûr qu'une pile de coups à "défaire" : rien à recalculer, et les déplacements en temps réel des smilers sont gérés aussi. Le coût mémoire est négligeable (quelques positions par coup).

Diagrammes : "Classes - modèle du jeu" (docs/diagrammes/modele.svg).

### Q31. Votre modèle est-il indépendant de l'affichage, de sorte qu'on puisse changer d'interface sans toucher aux règles ?

*Statut : décidé*

Oui, c'est demandé par le sujet. Aucune classe du modèle n'utilise Qt (std::string, std::vector, pas de QString). L'interface lit le modèle (getType, getPosition...) et appelle ses méthodes publiques. On pourrait remplacer Qt par une interface console sans changer une ligne du modèle. La position de la souris est convertie en coordonnées de cases par VueJeu avant d'arriver au modèle, qui ne connaît jamais les pixels.

Diagrammes : "Classes - modèle du jeu" (docs/diagrammes/modele.svg), "Classes - architecture Qt (MVC)" (docs/diagrammes/architecture.svg).

## 5. Architecture et données

### Q32. Adoptez-vous une séparation modèle, vue, contrôleur (MVC) ? Quelle classe joue chaque rôle ?

*Statut : proposé, à valider*

Oui.  
Modèle (C++ pur) : Partie, Historique, Niveau, Map, Case et ses filles, ObjetMobile et ses filles, ChargeurNiveau, ModeDeJeu, Progression, TableauScores, Parametres.  
Vue (Qt) : les écrans (QWidget) et VueJeu, qui dessine le plateau avec QPainter.  
Contrôleur : les gestionnaires d'événements Qt (EcranJeu::keyPressEvent, keyReleaseEvent, mouseMoveEvent, onTic du minuteur, slots onAnnuler, onRecommencer...) et FenetrePrincipale pour passer d'un écran à l'autre.

Diagrammes : "Classes - architecture Qt (MVC)" (docs/diagrammes/architecture.svg).

### Q33. Comment la vue est-elle prévenue d'un changement du modèle (rafraîchissement complet, mécanisme d'observateur) ?

*Statut : proposé, à valider*

Rafraîchissement complet, en temps réel : un QTimer appelle EcranJeu::onTic() toutes les 16 ms (environ 60 images par seconde). onTic() appelle Partie::mettreAJour(dt) (animation, smilers, lampe), puis update(), qui redessine tout le plateau dans paintEvent.  
Pas d'observateur : c'est l'interface qui fait avancer le temps, elle sait donc toujours quand redessiner. Le modèle reste sans dépendance (pas de signaux Qt dans le modèle).

Diagrammes : "Séquence - boucle temps réel (lampe, smilers)" (docs/diagrammes/sequence-temps-reel.svg).

### Q34. Sous quel format stockez-vous les niveaux : fichier texte au format Sokoban courant (# mur, @ joueur, $ caisse, . cible, * caisse sur cible, + joueur sur cible) ou autre format ?

*Statut : proposé, à valider*

Format Sokoban courant, un fichier par niveau (niveaux/niveau01.txt, niveau02.txt...).  
Symboles : # mur, espace sol, . cible, $ caisse, * caisse sur cible, @ joueur, + joueur sur cible, E porte de sortie (décor, dans un mur).  
Ajouts bonus : O trou, S smiler, et après la grille des lignes "ZONE SOMBRE ligne colonne largeur hauteur".  
Première ligne : ";" suivi du nom du niveau.

```
; Le hall
#######E#
#   .   #
# $ @ $ #
#   .   #
#########
```

### Q35. Comment vérifiez-vous qu'un fichier de niveau est valide (plateau fermé, un seul joueur, autant de caisses que de cibles) ?

*Statut : proposé, à valider*

ChargeurNiveau::valider() vérifie, dans cet ordre :  
1. le fichier existe et n'est pas vide ;  
2. tous les caractères sont connus ;  
3. taille maximale 30 x 20 ;  
4. exactement un joueur ;  
5. au moins une caisse, et autant de caisses que de cibles (+ trous) ;  
6. plateau fermé : en partant du joueur et en avançant de case en case sans traverser de mur, on ne doit jamais sortir de la grille.  
Au premier problème, il lance une ErreurNiveau avec un message précis (ex. "niveau03.txt : 2 joueurs trouvés").

Diagrammes : "Séquence - charger un niveau" (docs/diagrammes/sequence-chargement.svg).

### Q36. Où et sous quel format enregistrez-vous les sauvegardes et les meilleurs scores ?

*Statut : proposé, à valider*

Fichiers texte dans un dossier sauvegardes/ à côté de l'exécutable :  
- progression.txt : numéro du dernier niveau réussi ;  
- scores.txt : une ligne par score "niveau;nom;coups;temps" ;  
- parametres.txt : "cle=valeur" (volume, skin).  
Bonus : partie.txt pour la partie en cours.  
Texte plutôt que binaire : lisible, facile à déboguer, suffisant pour ces petites données.

### Q37. Comment gérez-vous les erreurs (fichier absent, niveau invalide) sans faire planter le jeu ?

*Statut : proposé, à valider*

Niveau absent ou invalide : ChargeurNiveau lance une ErreurNiveau ; FenetrePrincipale l'attrape et affiche le message dans une boîte de dialogue (QMessageBox) ; on reste sur l'écran de choix.  
Fichier de sauvegarde ou de scores absent ou illisible : on repart de zéro et on le recrée, sans message bloquant.  
Image ou son manquant : une couleur unie remplace l'image, le son est ignoré, un avertissement est écrit dans la console.

Diagrammes : "Séquence - charger un niveau" (docs/diagrammes/sequence-chargement.svg).

## 6. Interface utilisateur

### Q38. Interface console ou graphique ? Sur quels critères faites-vous ce choix ?

*Statut : décidé*

Graphique : imposé par le sujet ("application graphique", API Qt). C'est aussi indispensable pour notre thème (pixel art, lumière, zones sombres).

### Q39. Quels écrans prévoyez-vous (menu, choix du niveau, jeu, victoire, options) et comment passe-t-on de l'un à l'autre ?

*Statut : proposé, à valider*

D'après nos maquettes papier (05/11) : menu principal (Jouer, Code niveau, Scores, Paramètres, Aide, Crédits, Quitter), choix du mode, choix du niveau (vignettes + Précédent), jeu, pause (Reprendre, Quitter), fin de niveau (victoire : score + code ; ou Game Over), scores, paramètres, aide.  
Chaque écran est un widget d'une QStackedWidget ; les transitions sont décrites dans le diagramme "Navigation entre écrans".  
Version numérisée de tous les écrans : onglet Écrans de l'atelier (11 écrans, avec les noms des contrôles Qt).

Diagrammes : "Navigation entre écrans" (docs/diagrammes/navigation.svg).

### Q40. Quelles touches servent à se déplacer, annuler, recommencer et quitter ? Sont-elles rappelées à l'écran ?

*Statut : proposé, à valider*

Flèches (comme dans le sujet) ou ZQSD : se déplacer ; maintenir la touche pour avancer en continu. Souris : orienter la lampe torche (bonus). U ou Ctrl+Z : annuler. R : recommencer. Échap : pause, ou retour à l'écran précédent.  
Oui : rappel permanent en bas de l'écran de jeu, et boutons cliquables Annuler, Recommencer, Pause (comme dans les exemples du sujet).

### Q41. Quelles informations affichez-vous pendant la partie (numéro du niveau, nombre de coups, temps) ?

*Statut : proposé, à valider*

Numéro et nom du niveau, nombre de coups, nombre de poussées, temps écoulé, caisses rangées (ex. 2/4), annulations restantes si elles sont limitées, smilers restants (bonus). Bonus : mini-carte en haut à droite (maquette papier).

### Q42. Comment rendez-vous visibles les états importants, comme une caisse posée sur une cible ?

*Statut : proposé, à valider*

Caisse sur cible : image différente (bande verte + lueur). Niveau réussi : la porte de sortie s'ouvre, panneau EXIT allumé. Trou bouché : caisse enfoncée dans le sol. Zones sombres : on ne voit que le faisceau de la lampe (un cône orienté vers la souris) et un petit halo autour du personnage. Smiler pris dans la lumière : il pâlit puis disparaît. Images : voir l'onglet Sprites.

### Q43. Quel retour donnez-vous lorsqu'un coup est impossible : aucun, un son, un message ?

*Statut : proposé, à valider*

Petite secousse du plateau + son sourd ; le compteur ne bouge pas. Pas de message texte, pour ne pas gêner le jeu. Le son se coupe dans les paramètres.

### Q44. Comment l'affichage s'adapte-t-il à des niveaux de tailles différentes ?

*Statut : proposé, à valider*

Images de 16 x 16 pixels agrandies par un facteur entier (x 2 à x 4), choisi pour que tout le niveau tienne dans la fenêtre, et centrées. Pixels nets (pas de lissage). Recalculé quand la fenêtre change de taille. Comme un niveau fait au plus 30 x 20 cases, tout est toujours visible : pas de défilement.

### Q45. Avez-vous réalisé une maquette avant de coder, et l'avez-vous montrée à quelqu'un extérieur au groupe ?

*Statut : à compléter*

Oui : maquettes papier (05/11 : menu, choix de niveau, pause, écran de jeu avec zones éclairées), version numérisée de tous les écrans (onglet Écrans), et maquette jouable en temps réel (lampe, smilers) dans l'atelier de conception.  
À faire : la montrer à une personne extérieure au binôme, puis à la MOA lors d'une séance, et noter leurs remarques ici.

## 7. Tests et validation

### Q46. Quels tests unitaires écrivez-vous pour les règles de déplacement (mur, caisse contre un mur, deux caisses alignées, bord du plateau) ?

*Statut : proposé, à valider*

Tests du modèle seul (sans Qt), un par règle :  
T1 mur : le joueur ne bouge pas, compteur inchangé.  
T2 bord du plateau : déplacement refusé.  
T3 caisse contre un mur : rien ne bouge.  
T4 deux caisses alignées : rien ne bouge.  
T5 poussée simple : caisse et joueur avancent, coups +1, poussées +1.  
T6 caisse sur cible : estResolu() vrai seulement quand toutes y sont.  
T7 annuler : état précédent restauré ; pile vide -> refusé.  
T8 recommencer : état de départ et compteurs à zéro.  
T9 victoire unique (Q48).  
T10 niveaux invalides refusés (Q35).  
Bonus : T11 trou ; T12 smiler immobile tant que le joueur est hors du noir ; T13 smiler qui ne sort jamais des cases sombres ; T14 smiler dans le faisceau qui disparaît ; T15 contact = partie perdue ; T16 le faisceau ne traverse pas les murs.  
Les tests du temps réel appellent mettreAJour(dt) avec un dt fixe : ils restent reproductibles.

### Q47. Quels petits niveaux de test construisez-vous pour vérifier chaque règle une par une ?

*Statut : proposé, à valider*

Un mini-niveau par test, dans tests/niveaux/ (exemples ci-dessous, dans l'ordre T1, T3, T4, T5) :

```
T1 mur :            T3 caisse/mur :     T4 deux caisses :      T5 poussée :
#####               #####               #######                #####
#@#.#               #@$##               #@$$ .#                #@$.#
# $ #               #  .#               #    .#                #####
#####               #####               #######
```

### Q48. Comment vérifiez-vous que la victoire est détectée au bon moment, et une seule fois ?

*Statut : proposé, à valider*

Au bon moment : niveau à 2 caisses ; après avoir rangé la 1re, l'état est toujours EN_COURS ; après la 2e, il passe à GAGNEE.  
Une seule fois : une fois GAGNEE, jouer() et annuler() renvoient false, le score n'est enregistré qu'une fois et l'écran de fin ne s'ouvre qu'une fois.

Diagrammes : "États d'une partie" (docs/diagrammes/etats-partie.svg).

### Q49. Qui teste, et à quels moments du projet ?

*Statut : proposé, à valider*

Tests unitaires : écrits par celui qui code la classe, relancés avant chaque fusion dans main.  
Tests à la main : faits par l'autre membre du binôme à chaque nouvelle fonctionnalité.  
Avant le rendu (semaine du 14/02) : tous les niveaux joués jusqu'au bout, et test par une personne extérieure en suivant le manuel utilisateur.

### Q50. Quels critères permettront de dire que le projet est terminé ?

*Statut : proposé, à valider*

1. Toute la version minimale fonctionne.  
2. Tous les tests passent.  
3. Tous les niveaux se finissent.  
4. Aucun plantage, même avec un fichier absent ou invalide.  
5. Les 3 documents demandés par le sujet sont rédigés : manuel utilisateur avec captures, manuel développeur avec diagrammes justifiés, rapport avec Gantt.  
6. Les diagrammes correspondent au code final.  
7. Tout est déposé dans ProjetMonSokoban sur l'ENT avant le dimanche 21/02/2027, 23h59.
