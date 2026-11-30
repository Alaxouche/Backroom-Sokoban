# Revue de la conception - 30/11/2026

Relecture des documents de `Resources/` : maquettes papier (05/11), diagramme de classes (18/11), cahier des charges.
Les versions corrigées des diagrammes sont dans l'app `conception-app/` (onglet Diagrammes, groupe "Version corrigée") et dans `docs/diagrammes/`.
Mise à jour après lecture du sujet (`docs/Projet_UML_C++_2026_2027.pdf`) : C++ et Qt imposés, binôme, principe du Sokoban non modifiable.

## Ce qui est déjà bien

- **Séparation fixe / mobile** : `ObjetFixe` (mur, couloir, sortie, trou, cible) d'un côté, `ObjetMobile` (caisse, perso, parasite) de l'autre. C'est la bonne intuition.
- **Composition dans le bon sens** : le losange plein est du côté du "tout" (Niveau compose Map, Map compose les cases).
- **`afficher()` virtuelle** redéfinie dans chaque sous-classe : le polymorphisme est compris.
- **Maquettes des écrans faites avant de coder** (menu, choix de niveau, pause, zones éclairées/sombres) : c'est ce que demande la question 45.

## Problèmes à corriger (du plus important au moins important)

### 1. Plusieurs versions qui se contredisent
Il y a 3 versions : `Plateau / Partie / Joueur / Case` (05/11), puis `Case / Objet / Niveau / Personnage` et `Niveau / Map / Fixe / Mobile` (18/11).
Par exemple, `Personnage` est une classe à part dans l'une et une sous-classe de `Mobile` (`Perso`) dans l'autre.
-> Il faut **une seule version de référence**. Proposition : celle du 18/11, corrigée (diagramme "Classes - modèle du jeu").

### 2. Notation UML
- L'héritage est dessiné avec de simples traits. Il faut une **flèche à triangle vide, pointant vers la classe mère**.
- **Pas de multiplicités.** Exemples : un niveau a exactement 1 personnage, au moins 1 caisse et 0 ou plusieurs parasites.
- **Pas de types ni de visibilité** sur les attributs (`m_i` -> `-m_i : int`). Attributs en `-` (privé), ou `#` (protégé) s'ils servent aux classes filles.
- `ObjetFixe***` : on n'écrit pas de pointeurs dans un diagramme UML. On dessine une association avec une multiplicité. En C++, `std::vector<std::vector<Case*>>` est plus simple qu'un triple pointeur.

### 3. La même information stockée plusieurs fois (question 23)
- `m_nbl` et `m_nbc` sont dans `Niveau`, dans `Map`, dans `HotZone` et dans `SafeZone`. Il faut les garder **seulement dans `Map`**.
- `m_i` et `m_j` dans `ObjetFixe` : inutiles, car l'indice de la case dans la grille donne déjà sa position. Ils restent utiles dans `ObjetMobile`.
- `m_type` en plus des sous-classes : c'est soit l'héritage, soit une énumération (question 25), pas les deux.
- `bool OK` dans `Cible` : cette valeur peut se calculer (une caisse est-elle sur cette position ?). La stocker, c'est risquer qu'elle soit fausse après une annulation.

### 4. "Trou = sous-classe de Mur" : non
Un mur n'est jamais traversable. Un trou bouché le devient. Une classe fille doit pouvoir remplacer sa mère partout (principe de Liskov), donc `Trou` hérite de `Case`, avec un attribut `bouche`.

### 5. `Niveau` fait trop de choses
Il gère la musique, l'affichage, la sortie et les 4 déplacements.
- `DeplacerGauche/Droite/Haut/Bas` -> **une seule méthode `deplacerJoueur(Direction)`** avec une énumération `Direction`. Ça fait 4 fois moins de code à tester.
- "Pour chaque objet mobile" : une caisse ne bouge pas toute seule, c'est le joueur qui la pousse. Seules les créatures ont leurs propres déplacements (les smilers, qui ont remplacé l'objet parasite : `Niveau::mettreAJour(dt)`).
- La musique va dans l'`Application` (ou une classe `Audio`), pas dans le niveau.

### 6. Affichage dans le modèle (questions 31 et 32)
Avec `afficher()` dans chaque classe, les règles du jeu dépendent de la bibliothèque graphique.
Proposition : une classe `VueJeu` qui lit le modèle et dessine. Le modèle ne connaît pas la vue.
Le sujet le demande explicitement : l'application doit être "la plus indépendante possible de l'interface graphique". Garder `afficher()` (donc Qt) dans le modèle irait contre cette exigence.
`Map::afficher(p : ObjetGraphiqueMobile)` utilise une classe qui n'existe nulle part.

### 7. Zones mal décrites
`HotZone` et `SafeZone` ont `m_nbl` et `m_nbc`, mais rien ne dit **où** est la zone.
-> Une seule classe `Zone`, avec un rectangle (coin, largeur, hauteur) et un `TypeZone` (`SURE` / `SOMBRE`).
Deux sous-classes ne valent le coup que si leur comportement diffère vraiment.
"Hot zone" est ambigu : la note du 18/11 dit "hot zone = zone sombre", autant l'appeler `ZoneSombre`.

### 8. Classes manquantes
- `Partie` : coups, poussées, temps, état (en cours, gagnée, perdue).
- `Historique` : l'annulation est dans le cahier des charges, mais rien ne la gère dans le diagramme (question 30).
- `Position`, `Direction`, `ChargeurNiveau` (lire et valider les fichiers, questions 34 et 35).
- Les écrans, les modes de jeu et le tableau des scores (diagramme "architecture").

### 9. "Application -> Paramètres, Sélecteur, Scores, Éditeur"
Ce ne sont pas des sortes d'application, donc pas des classes filles.
Ce sont des **écrans** (avec Qt : des classes filles de `QWidget`, rangées dans une pile `QStackedWidget`) que l'application affiche l'un après l'autre.

### 10. Note "préparer des méthodes qui vont être modifiées par les parents"
Si l'idée est celle des méthodes virtuelles, c'est l'inverse : la **mère** déclare la méthode `virtual`, les **filles** la redéfinissent.

## Cahier des charges

- **Tout est noté "Min".** Il faut séparer l'obligatoire du bonus (question 11). Proposition dans le dossier de conception (Q11).
- **Génération procédurale = difficile.** Un niveau généré au hasard est souvent impossible à finir. Technique classique : partir d'un niveau résolu et "tirer" les caisses à l'envers. À garder en bonus.
- **Condition de victoire (question 9).** Le sujet la fixe : le niveau est réussi quand toutes les caisses sont rangées. Notre idée "puis atteindre la sortie" modifiait le principe du jeu, ce qui est interdit : la sortie devient un décor (la porte s'ouvre quand le niveau est réussi).
- **Thème et principe du jeu.** Trous, lampe torche et smilers (qui remplacent l'objet parasite) ajoutent des règles. Ils sont gardés en bonus et à faire valider par la MOA. Le déplacement fluide en temps réel ne change pas les règles : elles restent case par case.
- **Suggestions du sujet à reprendre :** code de fin de niveau (reprendre au dernier niveau réussi), temps écoulé, éditeur de niveaux.
- **À clarifier :** que fait `bougerSortie()` (la sortie se déplace-t-elle ?) ; "objet parasite / mort" (réglé : remplacé par les smilers, leur contact fait perdre la partie) ; "sauve midgame" (sauvegarde en cours de partie ?).
- Bonne idée à garder : l'annulation payante ("monnaie"). Les bouteilles ramassées dans le niveau peuvent servir de monnaie (sprite `eau_amande`).

## Diagrammes à ajouter (question 21)

Le diagramme de cas d'utilisation était commencé (titre seulement). Le manuel développeur demandé par le sujet exige cas d'utilisation, diagrammes de classes et diagrammes de séquence. Ajoutés, à relire en binôme :
cas d'utilisation, architecture Qt, séquence "jouer un coup", séquence "charger un niveau", états d'une partie, navigation entre écrans, Gantt (pour le rapport).

## Questions du dossier

Toutes les questions ont maintenant une réponse proposée : voir `docs/dossier-conception.md` (ou l'onglet Dossier de l'app). Restent à compléter par le binôme : Q1 (noms et rôles) et Q45 (montrer la maquette à quelqu'un d'extérieur).
