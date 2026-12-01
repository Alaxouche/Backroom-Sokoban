# MonSokoban : Backroom edition

Projet de programmation orientée objet, 4A IMDS, Polytech Clermont (binôme).
Application graphique "MonSokoban" : un Sokoban fidèle aux règles classiques, dans l'ambiance des Backrooms.
Modélisation en UML, développement en C++ avec Qt (imposés par le sujet).

**Rendu : dimanche 21 février 2027, 23h59**, dossier "ProjetMonSokoban" sur l'ENT (documents + code).

**Phase actuelle : conception.** Aucun code du jeu n'est écrit pour l'instant.

## Contenu

| Dossier / fichier | Rôle |
|---|---|
| `docs/Projet_UML_C++_2026_2027.pdf` | Sujet du projet |
| `Resources/` | Questions de conception (PDF), photos des brouillons et maquettes papier |
| `docs/dossier-conception.md` | Réponses aux 50 questions de conception (généré depuis l'atelier) |
| `docs/revue-conception.md` | Relecture des premiers diagrammes et du cahier des charges |
| `docs/manuel-developpeur.md` | Livrable : brouillon, partie conception rédigée |
| `docs/manuel-utilisateur.md` | Livrable : brouillon, captures à ajouter |
| `docs/rapport-projet.md` | Livrable : brouillon (plan du sujet, Gantt, outils) |
| `docs/diagrammes/` | Diagrammes UML et Gantt en SVG, à insérer dans les documents |
| `docs/maquettes/` | Maquettes numériques des 11 écrans en PNG (960 x 540) |
| `conception-app/` | Atelier de conception : dossier, diagrammes éditables, maquettes d'écrans, sprites, maquette jouable, présentation |
| `assets/sprites/` | Sprites pixel art 16x16 (`sprites.js` = source, `png/` = images pour Qt) |
| `tools/export_sprites.py` | Régénère les PNG à partir de `sprites.js` |
| `tools/generer_tuiles.js` | Génère les murs orientés et les variantes de sol dans `sprites.js` |

## Livrables demandés par le sujet

| Document | Contenu exigé | État |
|---|---|---|
| Manuel utilisateur | présentation, fonctionnement, captures d'écran | texte prévu, captures à faire |
| Manuel développeur | cas d'utilisation, classes, séquences, autres diagrammes ; arborescence ; écrans, contrôles et gestionnaires d'événements ; points importants du code | conception rédigée, programmation prévue |
| Rapport de projet | résumé, Gantt, outils, diagramme de classes, difficultés, bilans | plan + parties connues |
| Code | application Qt "MonSokoban" | pas commencé |

Les diagrammes doivent être justifiés et commentés : les justifications sont dans le manuel développeur.

## Atelier de conception

Ouvrir `conception-app/index.html` dans Chrome, Edge ou Firefox (double-clic, pas besoin de serveur).

- **Dossier (50 questions)** : réponses, statut de chaque question (décidé / proposé / à compléter), avancement par partie, export Markdown.
- **Diagrammes UML** : code Mermaid à gauche, aperçu à droite, export SVG/PNG.
- **Écrans** : maquettes numériques des 11 écrans (version numérisée des maquettes papier), avec les noms des contrôles Qt et la liste des gestionnaires d'événements.
- **Sprites** : galerie et téléchargement PNG à la taille voulue.
- **Maquette** : maquette jouable en temps réel (déplacement fluide, lampe torche à la souris, smilers). Ce n'est pas le code du jeu.
- **Présenter** (touche `P`) : diaporama pour les réunions avec la MOA. Les slides lisent les diagrammes et le dossier à jour.
  - flèches gauche / droite (ou `Espace`, `Page préc.` / `Page suiv.`) : changer de slide
  - `F` : plein écran
  - Clic sur un diagramme : zoom
  - `Échap` : quitter
  - Le texte des slides se modifie dans `conception-app/slides.js`.

Les modifications (diagrammes, réponses du dossier) restent dans le navigateur. Pour les partager au binôme : "Exporter le projet (.json)", puis "Importer" chez l'autre.
Pour mettre à jour les fichiers de `docs/` : "Exporter le dossier (.md)" et boutons SVG des diagrammes.

Mermaid est inclus dans `conception-app/vendor/` : l'app fonctionne sans Internet. Seules les polices viennent de Google Fonts ; sans Internet, une police par défaut est utilisée.

## Sprites

Chaque sprite est une grille de 16 lignes de 16 caractères. Chaque caractère est une couleur de la palette (`.` = transparent).
Après modification de `assets/sprites/sprites.js` :

```
python tools/export_sprites.py
```

Le script n'a besoin d'aucune bibliothèque externe. Il produit `png/<nom>.png` (16 px), `png/x4/<nom>.png` (64 px) et `png/spritesheet.png`.

### Murs orientés et variantes

Les murs ne sont pas dessinés à la main un par un : `node tools/generer_tuiles.js` les génère à partir du sprite `mur` (papier peint et plinthe), puis il faut relancer `export_sprites.py`.

Choix de la tuile d'un mur, d'après ses 4 voisins (le bord du niveau et la porte comptent comme des murs) :
- `mur_NESO` : un chiffre par voisin, dans l'ordre haut, droite, bas, gauche (1 = mur). Exemple : `mur_1010` = mur avec un mur au-dessus et un en dessous.
- La face (papier peint) n'est visible que si la case du dessous n'est pas un mur.
- Coins intérieurs : ajouter `mur_coin_no`, `mur_coin_ne`, `mur_coin_so` ou `mur_coin_se` quand les deux voisins du coin sont des murs mais pas la case en diagonale.
- Anti-répétition : un décor de face (`mur_deco_tache`, `fissure`, `dechire`, `prise`) sur environ 1 mur sur 3, et pour le sol une variante parmi `sol`, `sol_2`, `sol_3`, `sol_4`, leurs miroirs `_m` et `sol_tache`, choisie par une valeur fixe calculée à partir de la ligne et de la colonne.
- `ombre_mur` se pose sur toute case située juste sous un mur.

Exemple de rendu dans `conception-app/pixel.js` (méthodes `tuilesMur` et `varianteSol`).
