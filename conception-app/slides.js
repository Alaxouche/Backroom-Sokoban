// Contenu de la présentation (réunion avec la MOA : avancement de la conception).
// Une slide = { titre, classe?, html }. Raccourcis utilisables dans le html :
//   <div data-diagramme="modele"></div>          -> diagramme (version éditée dans l'app)
//   <div data-sprites="caisse,perso_bas"></div>  -> sprites pixel art
//   <div data-maquette></div>                    -> maquette interactive
//   <pre data-niveau-texte></pre>                -> texte du niveau de la maquette
//   <div data-avancement></div>                  -> avancement du dossier (onglet Dossier)
//   <div data-questions="19,34"></div>           -> réponses du dossier à ces questions
//   <div data-a-faire></div>                     -> questions du dossier encore "à compléter"
// Les éléments entre [crochets] sont à compléter par le binôme.

window.SLIDES = [
  {
    classe: "slide-titre",
    html: `
      <div data-sprites="perso_bas,caisse,cible,caisse_ok,sortie_ouverte" class="frise"></div>
      <h1 class="glitch" data-texte="MONSOKOBAN">MONSOKOBAN</h1>
      <p class="sous-titre">Backroom edition - avancement de la conception (UML)</p>
      <p class="meta">Projet de programmation orientée objet - C++ / Qt - 4A IMDS - Polytech Clermont</p>
      <p class="meta">[Prénom NOM] - [Prénom NOM] - réunion MOA du [date]</p>`
  },
  {
    titre: "Ce que demande le sujet",
    classe: "deux-colonnes",
    html: `
      <div class="carte">
        <h3>Imposé</h3>
        <ul>
          <li>Application graphique <b>"MonSokoban"</b></li>
          <li><b>UML</b> pour modéliser, <b>C++</b> et l'API <b>Qt</b> pour développer</li>
          <li>Application la plus <b>indépendante possible de l'interface</b></li>
          <li>Travail en <b>binôme</b></li>
          <li>On ne remet <b>pas en cause le principe</b> du Sokoban</li>
        </ul>
      </div>
      <div class="carte">
        <h3>À rendre le 21/02/2027, 23h59</h3>
        <ul>
          <li><b>Manuel utilisateur</b> (néophyte, captures d'écran)</li>
          <li><b>Manuel développeur</b> (cas d'utilisation, classes, séquences, arborescence, contrôles et gestionnaires d'événements)</li>
          <li><b>Rapport de projet</b> (dont diagramme de <b>Gantt</b>)</li>
          <li>Le code, dans "ProjetMonSokoban" sur l'ENT</li>
          <li>Diagrammes <b>justifiés et commentés</b></li>
        </ul>
      </div>`
  },
  {
    titre: "Notre idée : un Sokoban dans les Backrooms",
    classe: "deux-colonnes",
    html: `
      <div>
        <p class="accroche">Les règles du Sokoban, sans changement... dans des couloirs jaunes sans fin, sous des néons qui grésillent.</p>
        <ul>
          <li><b>Règles du sujet :</b> pousser une caisse à la fois, jamais tirer, ranger toutes les caisses avec le moins de coups possible.</li>
          <li><b>Thème :</b> pixel art Backrooms, moquette humide, porte EXIT qui s'ouvre quand le niveau est réussi.</li>
          <li><b>Prévu en bonus :</b> déplacement fluide en temps réel, lampe torche orientée à la souris, smilers qui rôdent dans le noir, trous à combler.</li>
        </ul>
      </div>
      <div class="colonne-sprites" data-sprites="perso_bas,caisse,cible,caisse_ok,trou,trou_bouche,sortie_ouverte,smiler"></div>`
  },
  {
    titre: "Prévu : temps réel, lampe torche et smilers",
    classe: "deux-colonnes",
    html: `
      <div class="carte">
        <h3>Déplacement fluide en temps réel</h3>
        <ul>
          <li>Le personnage <b>glisse</b> d'une case à l'autre ; une touche maintenue enchaîne les pas.</li>
          <li>Les créatures bougent <b>en continu</b>, même si le joueur ne joue pas.</li>
          <li>Les <b>règles restent case par case</b> : poussée, compteur de coups, victoire. Le principe du Sokoban ne change pas.</li>
          <li>Qt : un minuteur toutes les 16 ms appelle <code>Partie::mettreAJour(dt)</code>.</li>
        </ul>
      </div>
      <div class="carte">
        <h3>Lampe torche et smilers</h3>
        <ul>
          <li>La <b>lampe</b> suit la souris. Dans le noir, on ne voit que son faisceau.</li>
          <li>Les <b>smilers</b> ne se déplacent que dans les zones sombres.</li>
          <li>Dès que le joueur y entre, ils viennent vers lui <b>très lentement</b>.</li>
          <li>S'ils le touchent : partie perdue. Pointés par la lampe : ils <b>disparaissent</b>.</li>
        </ul>
        <div class="frise" data-sprites="perso_droite,smiler,smiler_eclaire"></div>
      </div>`
  },
  {
    titre: "Ce qui a changé après lecture du sujet",
    classe: "deux-colonnes",
    html: `
      <div class="carte">
        <h3>Ajusté</h3>
        <ul>
          <li><b>Victoire</b> = toutes les caisses rangées (avant : il fallait aussi atteindre la sortie). La porte devient un décor.</li>
          <li><b>Un coup</b> = un déplacement ou une poussée.</li>
          <li><b>Qt</b> pour l'interface ; <b>modèle en C++ pur</b> (aucune classe Qt).</li>
          <li><b>Binôme</b> : rôles et planning revus.</li>
          <li>Ajouts suggérés par le sujet : <b>code de niveau</b>, <b>temps écoulé</b>, <b>éditeur</b>.</li>
        </ul>
      </div>
      <div class="carte carte-bonus">
        <h3>Questions pour la MOA</h3>
        <ol>
          <li>Les <b>trous</b> (une caisse de plus, qui disparaît en bouchant le trou) restent-ils dans l'esprit du Sokoban ?</li>
          <li>Des <b>smilers</b> qui peuvent faire perdre la partie, et une <b>lampe torche</b> à la souris, sont-ils acceptables en bonus ?</li>
          <li>Un affichage <b>fluide en temps réel</b> (règles toujours case par case) respecte-t-il le principe du jeu ?</li>
          <li>Les diagrammes en <b>Mermaid</b> conviennent-ils, ou faut-il un outil UML (StarUML...) ?</li>
        </ol>
      </div>`
  },
  {
    titre: "Avancement du dossier de conception",
    html: `<div data-avancement></div>
      <p class="pied">50 questions de conception. "Proposé" = réponse rédigée, à valider par le binôme.</p>`
  },
  {
    titre: "Cahier des charges - priorisé",
    classe: "deux-colonnes",
    html: `
      <div class="carte">
        <h3>Version minimale</h3>
        <ul>
          <li>Règles du Sokoban, flèches du clavier</li>
          <li>Au moins 2 niveaux (fichiers texte), difficulté croissante</li>
          <li>Compteur de coups ; niveau suivant quand c'est réussi</li>
          <li>Recommencer le niveau</li>
          <li>Menu, aide, paramètres (application Qt)</li>
          <li>Thème graphique Backrooms</li>
        </ul>
      </div>
      <div class="carte carte-bonus">
        <h3>Bonus, par priorité</h3>
        <ol>
          <li>Annuler (tout l'historique)</li>
          <li>Temps écoulé</li>
          <li>Code de fin de niveau</li>
          <li>Tableau des scores</li>
          <li>Déplacement fluide en temps réel</li>
          <li>Zones sombres, lampe torche, smilers</li>
          <li>Éditeur de niveaux, trous</li>
          <li>Skins, mode infini, sauvegarde en cours de partie</li>
        </ol>
      </div>`
  },
  {
    titre: "Cas d'utilisation",
    html: `<div data-diagramme="cas-utilisation"></div>`
  },
  {
    titre: "Scénario \"Se déplacer\"",
    html: `<div data-questions="19"></div>`
  },
  {
    titre: "Diagramme de classes - premier jet",
    html: `<div data-diagramme="classes-v1"></div>
      <p class="pied">Version papier du 18/11 : bonne base (héritage Case / Objet mobile, composition), mais plusieurs défauts.</p>`
  },
  {
    titre: "Ce qu'on a corrigé",
    classe: "deux-colonnes liste-dense",
    html: `
      <div class="carte"><ul>
        <li><b>Notation :</b> héritage = flèche à triangle vide, composition = losange plein côté "tout".</li>
        <li><b>Doublons :</b> <code>m_nbl / m_nbc</code> étaient dans Niveau, Map et chaque zone -> seulement dans Map.</li>
        <li><b>Héritage ou attribut <code>m_type</code> :</b> pas les deux, on garde l'héritage.</li>
        <li><b>Position des cases fixes :</b> inutile, l'indice dans la grille la donne déjà.</li>
        <li><b>Trou n'est pas un Mur :</b> un trou bouché devient traversable, ce n'est donc pas un mur.</li>
      </ul></div>
      <div class="carte"><ul>
        <li><b>4 méthodes Deplacer...()</b> -> une seule <code>deplacerJoueur(Direction)</code>.</li>
        <li><b><code>bool OK</code> dans Cible</b> -> calculé, pour éviter les incohérences.</li>
        <li><b>Musique et affichage</b> sortis du modèle (indépendance vis-à-vis de Qt).</li>
        <li><b>Ajouts :</b> Partie, Historique (annulation), Position, Direction, types, visibilités, multiplicités.</li>
      </ul></div>`
  },
  {
    titre: "Modèle du jeu (C++ pur)",
    html: `<div data-diagramme="modele"></div>`
  },
  {
    titre: "Nos choix de conception",
    classe: "tableau-choix",
    html: `
      <table>
        <tr><th>Question</th><th>Choix</th><th>Pourquoi</th></tr>
        <tr><td>Q22 Caisse : classe ou attribut ?</td><td>Classe (ObjetMobile)</td><td>Elle bouge, a une position, peut disparaître</td></tr>
        <tr><td>Q23 Qui connaît la position ?</td><td>L'objet lui-même</td><td>La Map ne stocke que le fixe : aucun doublon</td></tr>
        <tr><td>Q24 Qui applique les règles ?</td><td>Niveau</td><td>Seule classe qui voit la map ET les objets</td></tr>
        <tr><td>Q25 Types de cases ?</td><td>Héritage de Case</td><td>Comportements différents, polymorphisme</td></tr>
        <tr><td>Q9 Victoire ?</td><td>estResolu()</td><td>Toutes les caisses rangées (règle du sujet)</td></tr>
        <tr><td>Q30 Annulation ?</td><td>Pile d'états</td><td>Simple, rien à recalculer</td></tr>
        <tr><td>Q31 Indépendance ?</td><td>Aucun Qt dans le modèle</td><td>Exigence du sujet</td></tr>
        <tr><td>Q33 Temps réel ?</td><td>mettreAJour(dt)</td><td>Animation et smilers continus, règles sur la grille</td></tr>
      </table>`
  },
  {
    titre: "Architecture Qt (MVC)",
    html: `<div data-diagramme="architecture"></div>`
  },
  {
    titre: "Séquence : jouer un coup",
    html: `<div data-diagramme="sequence-coup"></div>`
  },
  {
    titre: "Séquence : boucle temps réel (lampe, smilers)",
    html: `<div data-diagramme="sequence-temps-reel"></div>`
  },
  {
    titre: "Séquence : charger un niveau",
    html: `<div data-diagramme="sequence-chargement"></div>`
  },
  {
    titre: "États d'une partie",
    html: `<div data-diagramme="etats-partie"></div>`
  },
  {
    titre: "États d'un smiler",
    html: `<div data-diagramme="etats-smiler"></div>`
  },
  {
    titre: "Données : niveaux et sauvegardes",
    html: `<div data-questions="34,36"></div>`
  },
  {
    titre: "Écrans : nos maquettes papier",
    classe: "deux-colonnes photos-slide",
    html: `
      <div class="photos">
        <img src="../Resources/20261105_152819.jpg" alt="Maquette papier du menu principal">
        <img src="../Resources/20261105_152636.jpg" alt="Maquette papier de l'écran de jeu, du menu pause et du choix de niveau">
      </div>
      <div>
        <ul>
          <li><b>Menu :</b> Jouer, Paramètres, Aide, Quitter, Crédits (+ Code niveau, Scores)</li>
          <li><b>Jeu :</b> zones éclairées et zones sombres, mini-carte, engrenage -> pause</li>
          <li><b>Pause :</b> Reprendre, Quitter</li>
          <li><b>Choix du niveau :</b> vignettes numérotées, bouton Précédent</li>
        </ul>
        <p class="petit">Chaque écran = un widget Qt d'une pile (QStackedWidget). Version numérisée : slides suivantes.</p>
      </div>`
  },
  {
    titre: "Maquettes numériques : menus",
    html: `
      <div class="ecrans-grille">
        <div data-ecran="menu"></div>
        <div data-ecran="niveaux"></div>
        <div data-ecran="mode"></div>
        <div data-ecran="code"></div>
      </div>`
  },
  {
    titre: "Maquette numérique : écran de jeu",
    html: `<div class="ecran-seul" data-ecran="jeu"></div>
      <p class="pied">Lampe torche orientée par la souris (viseur) : le smiler pris dans le faisceau pâlit puis disparaît. La porte EXIT reste visible dans le noir.</p>`
  },
  {
    titre: "Maquettes numériques : pause et fin de niveau",
    html: `
      <div class="ecrans-grille">
        <div data-ecran="pause"></div>
        <div data-ecran="victoire"></div>
        <div data-ecran="gameover"></div>
        <div data-ecran="aide"></div>
      </div>`
  },
  {
    titre: "Contrôles Qt prévus (exemple : menu)",
    classe: "deux-colonnes",
    html: `
      <div class="ecran-seul" data-ecran="menu" data-noms="oui" data-legende="non"></div>
      <div class="carte">
        <h3>Pour le manuel développeur</h3>
        <ul>
          <li>Chaque contrôle a un <b>nom</b> (btnJouer...), un <b>type Qt</b> (QPushButton...) et un <b>gestionnaire</b> (onJouer()...).</li>
          <li>Le sujet demande cette liste : "écrans du jeu + liste des contrôles + gestionnaires d'événements".</li>
          <li>Elle est générée depuis les maquettes (onglet Écrans de l'atelier).</li>
        </ul>
      </div>`
  },
  {
    titre: "Navigation entre écrans",
    html: `<div data-diagramme="navigation"></div>`
  },
  {
    titre: "Interface en jeu",
    classe: "deux-colonnes",
    html: `
      <div class="carte">
        <h3>Contrôles</h3>
        <ul>
          <li><b>Flèches</b> ou ZQSD : se déplacer (maintenir pour avancer en continu)</li>
          <li><b>Souris</b> : orienter la lampe torche</li>
          <li><b>U</b> ou Ctrl+Z : annuler</li>
          <li><b>R</b> : recommencer</li>
          <li><b>Échap</b> : pause / retour</li>
          <li>Rappel en bas de l'écran + boutons Annuler, Recommencer, Pause</li>
        </ul>
      </div>
      <div class="carte">
        <h3>Affichage et retours</h3>
        <ul>
          <li>Niveau, coups, poussées, temps, caisses rangées</li>
          <li>Caisse rangée : bande verte</li>
          <li>Coup impossible : secousse + son, compteur inchangé</li>
          <li>Dans le noir : seul le faisceau de la lampe éclaire</li>
          <li>Niveau réussi : la porte EXIT s'ouvre, puis score et code</li>
        </ul>
      </div>`
  },
  {
    titre: "Direction artistique",
    html: `<div data-sprites="sol,mur,cible,trou,trou_bouche,sortie,sortie_ouverte,caisse,caisse_ok,perso_bas,perso_haut,perso_gauche,perso_droite,smiler,smiler_eclaire,eau_amande" class="galerie-slide"></div>
      <p class="pied">Pixel art 16x16, palette "jaune Backrooms". Source : <code>assets/sprites/sprites.js</code>, export PNG pour Qt (QPixmap).</p>`
  },
  {
    titre: "Maquette interactive",
    classe: "deux-colonnes maquette-slide",
    html: `
      <div data-maquette></div>
      <div>
        <p>Pour essayer les règles, le temps réel, la lampe et les smilers (ce n'est pas le code du jeu).</p>
        <pre data-niveau-texte></pre>
        <p class="petit"># mur - $ caisse - . cible - @ joueur - E porte (décor) - O trou - S smiler (bonus)<br>Colonnes de droite dans le noir. La souris oriente la lampe.</p>
        <p class="petit">Cliquez sur le jeu pour jouer, Échap pour revenir aux slides.</p>
      </div>`
  },
  {
    titre: "Plan de tests",
    html: `<div data-questions="46,48"></div>`
  },
  {
    titre: "Planning (Gantt)",
    html: `<div data-diagramme="planning"></div>`
  },
  {
    titre: "Reste à faire avant de coder",
    classe: "deux-colonnes",
    html: `
      <div class="carte">
        <h3>Questions du dossier à compléter</h3>
        <div data-a-faire></div>
      </div>
      <div class="carte carte-bonus">
        <h3>Prochaines étapes</h3>
        <ul>
          <li>Valider avec vous les bonus du thème (trous, parasite)</li>
          <li>Valider toutes les réponses "proposées"</li>
          <li>Écrire les fichiers de niveaux et les niveaux de test</li>
          <li>Rédiger la partie conception du manuel développeur</li>
          <li>Puis : modèle C++ et tests unitaires (dès le 14/12)</li>
        </ul>
      </div>`
  }
];
