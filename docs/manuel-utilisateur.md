# MonSokoban : manuel utilisateur

> **Brouillon.** Le texte suit le fonctionnement prévu. Les captures d'écran (`[Capture : ...]`) seront ajoutées quand le jeu sera développé.

## 1. Sommaire

1. Sommaire
2. Présentation du jeu
3. Fonctionnalités du logiciel
   1. Lancer le jeu et naviguer dans les menus
   2. Jouer un niveau
   3. Zones sombres, lampe torche et smilers
   4. Annuler, recommencer, mettre en pause
   5. Fin d'un niveau et code de niveau
   6. Scores, paramètres et aide

## 2. Présentation du jeu

MonSokoban est un jeu de réflexion. Vous dirigez un personnage perdu dans les *Backrooms*, des couloirs jaunes sans fin éclairés par des néons.

**But.** Pousser toutes les caisses sur les marquages au sol (les cibles), en faisant le moins de coups possible. Un coup est un déplacement ou une poussée.

**Règles.**
- Vous vous déplacez d'une case vers le haut, le bas, la gauche ou la droite.
- Vous pouvez pousser une caisse, mais jamais la tirer.
- Vous ne pouvez pousser qu'une seule caisse à la fois. Une caisse contre un mur ou contre une autre caisse ne bouge pas.
- Quand toutes les caisses sont rangées, la porte de sortie s'ouvre : le niveau est réussi et vous passez au suivant, un peu plus difficile.
- Si une caisse est coincée, vous pouvez annuler vos derniers coups ou recommencer le niveau.

`[Capture : un niveau en cours, avec la légende des éléments (personnage, caisse, cible, mur)]`

## 3. Fonctionnalités du logiciel

### 3.1 Lancer le jeu et naviguer dans les menus

Au lancement, le menu principal s'affiche :

| Bouton | Action |
|---|---|
| Jouer | choisir le mode, puis le niveau |
| Code niveau | saisir le code obtenu à la fin d'un niveau pour reprendre directement |
| Scores | voir les meilleurs scores de chaque niveau |
| Paramètres | régler le volume et l'apparence |
| Aide | rappel des règles et des touches |
| Crédits | auteurs du jeu |
| Quitter | fermer le jeu |

`[Capture : menu principal]`

Dans l'écran de choix du niveau, cliquez sur un niveau débloqué. Les niveaux se débloquent dans l'ordre.

`[Capture : choix du niveau]`

### 3.2 Jouer un niveau

| Touche | Action |
|---|---|
| flèches haut, bas, gauche, droite (ou Z, Q, S, D) | se déplacer, pousser une caisse ; gardez la touche enfoncée pour avancer en continu |
| souris | orienter la lampe torche |
| U ou Ctrl+Z | annuler le dernier coup |
| R | recommencer le niveau |
| Échap | pause |

En haut de l'écran, vous voyez :
- le numéro et le nom du niveau ;
- le nombre de coups et de poussées ;
- le temps écoulé ;
- le nombre de caisses rangées.

Une caisse bien rangée prend une bande verte. Si un déplacement est impossible, l'écran tremble légèrement et le compteur ne change pas.

`[Capture : écran de jeu, avec les informations du haut et les touches rappelées en bas]`

### 3.3 Zones sombres, lampe torche et smilers

Certaines parties des niveaux sont plongées dans le noir. Vous n'y voyez que ce qu'éclaire votre lampe torche : elle pointe toujours vers votre souris.

Dans le noir vivent les **smilers** : deux yeux et un grand sourire. Ils ne sortent jamais des zones sombres. Dès que vous y entrez, ils s'approchent de vous, très lentement.
- S'ils vous touchent, la partie est perdue. Vous pouvez alors annuler votre dernier coup ou recommencer.
- Pointez votre lampe sur eux : au bout d'un court instant dans la lumière, ils disparaissent.
- La lumière ne traverse ni les murs ni les caisses.

`[Capture : zone sombre, faisceau de la lampe sur un smiler]`

### 3.4 Annuler, recommencer, mettre en pause

- **Annuler** (bouton ou U) : revient au coup précédent. Vous pouvez annuler plusieurs fois, jusqu'au début du niveau.
- **Recommencer** (bouton ou R) : remet le niveau dans son état de départ et remet les compteurs à zéro.
- **Pause** (bouton Pause ou Échap) : met le jeu en pause ; le temps et les smilers s'arrêtent. Choisissez *Reprendre*, *Recommencer*, *Paramètres* ou *Quitter la partie*.

### 3.5 Fin d'un niveau et code de niveau

Quand toutes les caisses sont rangées, la porte s'ouvre et l'écran de fin affiche votre nombre de coups, votre temps et un **code**. Notez-le : il permet de reprendre plus tard directement au niveau suivant (bouton *Code niveau* du menu).

`[Capture : écran de fin de niveau]`

### 3.6 Scores, paramètres et aide

- **Scores** : les meilleurs résultats de chaque niveau (moins de coups = mieux).
- **Paramètres** : volume des sons et de la musique, apparence.
- **Aide** : résumé des règles et des touches.
