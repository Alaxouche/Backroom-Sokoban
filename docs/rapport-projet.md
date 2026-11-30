# MonSokoban : rapport de projet

> **Brouillon (plan du sujet).** Les parties marquées *à rédiger* seront écrites en fin de projet. Ce qui est déjà connu (planning, outils, diagramme de classes) est rempli.

## 1. Résumé et mots clés

*À rédiger (5 à 8 lignes).*

**Mots clés :** Sokoban, programmation orientée objet, UML, C++, Qt, MVC.

## 2. Sommaire

1. Résumé et mots clés
2. Sommaire
3. Introduction
4. Présentation du jeu
5. Planification
6. Outils utilisés
7. Diagramme de classes
8. Travail réalisé, difficultés et solutions
9. Bilan personnel et bilan de compétences
10. Conclusion
11. Bibliographie
12. Annexes

## 3. Introduction

*À rédiger.* Contexte : projet de programmation orientée objet de 4e année IMDS (Polytech Clermont), en binôme. Objectif : une application graphique "MonSokoban" modélisée en UML et développée en C++ avec Qt.

## 4. Présentation du jeu

Le Sokoban est un casse-tête : le joueur pousse des caisses, une à la fois et sans jamais les tirer, pour les ranger sur des emplacements prédéfinis, avec le moins de coups possible. Notre version garde ce principe intact et l'habille d'un thème "Backrooms" : couloirs jaunes, néons, pixel art. En bonus, nous prévoyons un affichage fluide en temps réel, des zones sombres explorées avec une lampe torche orientée à la souris, et des smilers, créatures du noir qu'il faut éclairer pour les faire disparaître.

## 5. Planification

![Diagramme de Gantt](diagrammes/planning.svg)

**Planning prévisionnel au 30/11/2026.** Rendu le dimanche 21/02/2027 à 23h59.

**Jalons :**
- validation de la conception par la MOA (13/12) ;
- version minimale (31/01) ;
- gel des fonctionnalités (14/02).

*À compléter en fin de projet : planning réel et explication des écarts.*

## 6. Outils utilisés

| Outil | Usage |
|---|---|
| C++ (standard 17) | langage du projet (imposé) |
| Qt (Widgets, Multimedia) | interface graphique (imposée) ; version à confirmer selon les salles de TP |
| Qt Creator | environnement de développement, compilation |
| UML (Mermaid, atelier de conception du dépôt) | diagrammes de conception |
| Git, GitHub | partage du code, historique, relecture |
| Python (script `tools/export_sprites.py`) | export des images pixel art |

## 7. Diagramme de classes

![Modèle du jeu](diagrammes/modele.svg)

![Architecture Qt](diagrammes/architecture.svg)

Justifications et commentaires : voir le manuel développeur, partie 2.2.

## 8. Travail réalisé, difficultés et solutions

*À rédiger.* Points déjà identifiés pendant la conception :
- **Respect du principe du Sokoban.** Notre première idée imposait d'atteindre une sortie après avoir rangé les caisses. Le sujet interdit de modifier le principe du jeu : la victoire est revenue à "toutes les caisses rangées", et la sortie est devenue un décor.
- **Premier diagramme de classes.** Il contenait des informations en double (taille de la grille dans 4 classes, position des cases fixes) et un héritage incorrect (Trou sous-classe de Mur). Les corrections sont détaillées dans `docs/revue-conception.md`.
- **Annulation.** Choix d'une pile d'états plutôt que d'une pile de coups inverses.
- **Temps réel et principe du Sokoban.** Nous voulions un déplacement fluide et des créatures qui bougent en continu. Pour ne pas changer le principe du jeu, les règles restent sur la grille (une poussée, un coup) ; seuls l'affichage et les smilers sont continus (`Partie::mettreAJour(dt)`).
- **Lampe torche.** La souris est en pixels, le modèle en cases : la conversion est faite par la vue, pour que le modèle reste indépendant de Qt.

## 9. Bilan personnel et bilan de compétences

*À rédiger par chaque membre du binôme.*

## 10. Conclusion

*À rédiger.*

## 11. Bibliographie

- Sujet du projet : *Projet de programmation orientée objet*, C. de Vaulx, Polytech Clermont, 2026-2027.
- Documentation officielle de Qt : https://doc.qt.io
- *À compléter.*

## 12. Annexes

- Dossier de conception (50 questions) : `docs/dossier-conception.md`
- Revue de la première conception : `docs/revue-conception.md`
- Diagrammes au format SVG : `docs/diagrammes/`
