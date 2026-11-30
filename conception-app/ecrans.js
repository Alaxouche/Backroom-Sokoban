// Maquettes numériques des écrans de MonSokoban (version numérisée des maquettes papier du 05/11).
// Chaque écran est dessiné à 960 x 540 puis mis à l'échelle.
// data-ctrl="nom|TypeQt|gestionnaire" : nom du contrôle Qt prévu (affichable sur la maquette,
// et repris dans le tableau des contrôles du manuel développeur).
(function () {
  "use strict";

  const b = (texte, ctrl, classe = "") =>
    `<span class="e-btn ${classe}" data-ctrl="${ctrl}">${texte}</span>`;
  const sp = (nom, px) => `<canvas class="e-sprite" data-sprite="${nom}" data-px="${px}"></canvas>`;

  const hudJeu = `
    <div class="e-hud">
      ${b("Pause", "btnMenu|QPushButton|onPause()", "e-btn-petit")}
      <span class="e-infos" data-ctrl="lblInfos|QLabel|mis à jour par onTic()">
        NIVEAU <b>4</b> Le hall &nbsp; COUPS <b>23</b> &nbsp; POUSSÉES <b>6</b> &nbsp; TEMPS <b>1:42</b> &nbsp; CAISSES <b>2/3</b>
      </span>
      <span class="e-minicarte" data-ctrl="miniCarte|QWidget|bonus">carte</span>
    </div>`;
  const plateau = (scene) => `<div class="e-plateau" data-scene='${JSON.stringify(scene)}'></div>`;
  const basJeu = `
    <div class="e-bas">
      <span class="e-touches" data-ctrl="(clavier et souris)|QKeyEvent / QMouseEvent|keyPressEvent(), mouseMoveEvent()">
        Flèches/ZQSD : bouger - Souris : lampe - U : annuler - R : recommencer - Échap : pause
      </span>
      ${b("Annuler (U)", "btnAnnuler|QPushButton|onAnnuler()", "e-btn-petit")}
      ${b("Recommencer (R)", "btnRecommencer|QPushButton|onRecommencer()", "e-btn-petit")}
    </div>`;
  const sceneJeu = {
    joueur: [2, 8], dir: "droite",
    visee: { x: 10.4, y: 1.5 },
    smilers: [[10.4, 1.55, 0.25], [11.5, 4.5, 0]],
  };
  const ecranJeu = (scene = sceneJeu) => `<div class="e-fond-jeu">${hudJeu}${plateau(scene)}${basJeu}</div>`;

  window.ECRANS = [
    {
      id: "menu", titre: "Menu principal",
      note: "Reprend la maquette papier : Jouer, Paramètres, Aide, Quitter, Crédits. Ajouts : Code niveau et Scores.",
      html: `
        <div class="e-fond-papier">
          <div class="e-couloir">${sp("smiler", 48)}</div>
          <div class="e-titre-jeu e-compact">MONSOKOBAN</div>
          <div class="e-sous-titre">backroom edition</div>
          <div class="e-colonne e-menu">
            ${b("Jouer", "btnJouer|QPushButton|onJouer()", "e-btn-principal")}
            ${b("Code niveau", "btnCodeNiveau|QPushButton|onCodeNiveau()")}
            ${b("Scores", "btnScores|QPushButton|onScores()")}
            ${b("Paramètres", "btnParametres|QPushButton|onParametres()")}
            ${b("Aide", "btnAide|QPushButton|onAide()")}
            ${b("Quitter", "btnQuitter|QPushButton|onQuitter()")}
          </div>
          <div class="e-coin-bas-gauche">${b("Crédits", "btnCredits|QPushButton|onCredits()", "e-btn-petit")}</div>
          <div class="e-coin-bas-droite e-discret">v0.1</div>
        </div>`,
    },
    {
      id: "mode", titre: "Choix du mode",
      note: "Normal = niveaux dans l'ordre. Infini et Custom sont des bonus.",
      html: `
        <div class="e-fond-papier">
          <div class="e-titre-ecran">Choisir un mode</div>
          <div class="e-cartes">
            <span class="e-carte" data-ctrl="btnModeNormal|QPushButton|onModeNormal()">
              ${sp("caisse", 64)}<b>Normal</b><small>Les niveaux dans l'ordre, du plus simple au plus difficile.</small></span>
            <span class="e-carte e-bonus" data-ctrl="btnModeInfini|QPushButton|onModeInfini()">
              ${sp("smiler", 64)}<b>Infini</b><small>Des niveaux générés sans fin. (bonus)</small></span>
            <span class="e-carte e-bonus" data-ctrl="btnModeCustom|QPushButton|onModeCustom()">
              ${sp("cible", 64)}<b>Custom</b><small>Jouer et créer ses propres niveaux. (bonus)</small></span>
          </div>
          <div class="e-coin-bas-gauche">${b("Précédent", "btnPrecedent|QPushButton|onPrecedent()", "e-btn-petit")}</div>
        </div>`,
    },
    {
      id: "niveaux", titre: "Choix du niveau",
      note: "Reprend la maquette papier (vignettes numérotées, bouton Précédent). Les niveaux se débloquent dans l'ordre.",
      html: `
        <div class="e-fond-papier">
          <div class="e-titre-ecran">Choisir un niveau</div>
          <div class="e-grille" data-ctrl="grilleNiveaux|QGridLayout de QPushButton|onNiveauChoisi(int)">
            ${Array.from({ length: 12 }, (_, i) => {
              const n = i + 1;
              if (n <= 3) return `<span class="e-niveau e-fait"><b>${n}</b><small>record ${[14, 31, 52][i]} coups</small></span>`;
              if (n === 4) return `<span class="e-niveau e-courant"><b>${n}</b><small>à jouer</small></span>`;
              return `<span class="e-niveau e-verrou"><b>${n}</b><small>verrouillé</small></span>`;
            }).join("")}
          </div>
          <div class="e-coin-bas-gauche">${b("Précédent", "btnPrecedent|QPushButton|onPrecedent()", "e-btn-petit")}</div>
        </div>`,
    },
    {
      id: "jeu", titre: "Écran de jeu",
      note: "La lampe torche suit la souris. Dans la zone sombre (à droite), on ne voit que le faisceau ; un smiler pris dans la lumière disparaît.",
      html: ecranJeu(),
      viseur: sceneJeu.visee,
    },
    {
      id: "pause", titre: "Pause",
      note: "Reprend la maquette papier (engrenage en haut à gauche). Le temps et les smilers sont arrêtés.",
      html: `${ecranJeu()}
        <div class="e-voile"></div>
        <div class="e-dialogue">
          <div class="e-titre-ecran">Pause</div>
          <div class="e-colonne">
            ${b("Reprendre", "btnReprendre|QPushButton|onReprendre()", "e-btn-principal")}
            ${b("Recommencer", "btnRecommencerPause|QPushButton|onRecommencer()")}
            ${b("Paramètres", "btnParametresPause|QPushButton|onParametres()")}
            ${b("Quitter la partie", "btnQuitterPartie|QPushButton|onQuitterPartie()")}
          </div>
        </div>`,
    },
    {
      id: "victoire", titre: "Niveau réussi",
      note: "Toutes les caisses sont rangées : la porte s'ouvre. Le code permet de reprendre plus tard au niveau suivant (suggestion du sujet).",
      html: `
        <div class="e-fond-papier">
          <div class="e-porte">${sp("sortie_ouverte", 128)}</div>
          <div class="e-dialogue e-dialogue-large">
            <div class="e-titre-ecran" data-ctrl="lblMessage|QLabel|">Niveau réussi !</div>
            <div class="e-stats">
              <span>Coups <b>46</b></span><span>Poussées <b>12</b></span><span>Temps <b>2:05</b></span><span>Record <b>44</b></span>
            </div>
            <div class="e-code">Code du niveau suivant : <b data-ctrl="lblCode|QLabel|">NEON-4821</b></div>
            <div class="e-ligne">
              <span class="e-champ" data-ctrl="champNom|QLineEdit|bonus">Votre nom</span>
              ${b("Enregistrer le score", "btnEnregistrer|QPushButton|onEnregistrerScore()", "e-btn-petit")}
            </div>
            <div class="e-ligne">
              ${b("Rejouer", "btnRejouer|QPushButton|onRejouer()")}
              ${b("Niveau suivant", "btnSuivant|QPushButton|onSuivant()", "e-btn-principal")}
              ${b("Menu", "btnRetourMenu|QPushButton|onMenu()")}
            </div>
          </div>
        </div>`,
    },
    {
      id: "gameover", titre: "Game Over (bonus smilers)",
      note: "Un smiler a touché le joueur. On peut annuler le dernier coup, recommencer ou revenir au menu.",
      html: `${ecranJeu({ ...sceneJeu, joueur: [2, 9], smilers: [[10.1, 1.9, 0]], visee: { x: 8, y: 4 }, fin: "perdu" })}
        <div class="e-voile e-voile-rouge"></div>
        <div class="e-dialogue">
          <div class="e-gros-smiler">${sp("smiler", 96)}</div>
          <div class="e-titre-ecran" data-ctrl="lblMessage|QLabel|">Un smiler vous a attrapé</div>
          <div class="e-colonne">
            ${b("Annuler le dernier coup", "btnAnnulerFin|QPushButton|onAnnuler()", "e-btn-principal")}
            ${b("Recommencer", "btnRejouer|QPushButton|onRejouer()")}
            ${b("Menu", "btnRetourMenu|QPushButton|onMenu()")}
          </div>
        </div>`,
    },
    {
      id: "code", titre: "Code niveau",
      note: "Boîte de dialogue ouverte depuis le menu. Un code inconnu affiche un message sans fermer la boîte.",
      html: `
        <div class="e-fond-papier e-flou">
          <div class="e-titre-jeu">MONSOKOBAN</div>
        </div>
        <div class="e-voile"></div>
        <div class="e-dialogue">
          <div class="e-titre-ecran">Code niveau</div>
          <p class="e-texte">Entrez le code affiché à la fin d'un niveau.</p>
          <span class="e-champ e-champ-large" data-ctrl="champCode|QLineEdit (QInputDialog)|">NEON-4821</span>
          <p class="e-erreur">Code inconnu, vérifiez la saisie.</p>
          <div class="e-ligne">
            ${b("Annuler", "btnAnnulerCode|QPushButton|reject()")}
            ${b("Valider", "btnValiderCode|QPushButton|accept()", "e-btn-principal")}
          </div>
        </div>`,
    },
    {
      id: "scores", titre: "Scores",
      note: "Les 10 meilleurs scores par niveau (moins de coups = mieux, départage au temps). Bonus.",
      html: `
        <div class="e-fond-papier">
          <div class="e-titre-ecran">Meilleurs scores</div>
          <div class="e-ligne">Niveau <span class="e-champ" data-ctrl="choixNiveau|QComboBox|onNiveauChange(int)">4 - Le hall</span></div>
          <table class="e-table" data-ctrl="tableScores|QTableWidget|">
            <tr><th>Rang</th><th>Nom</th><th>Coups</th><th>Temps</th></tr>
            <tr><td>1</td><td>Alex</td><td>44</td><td>1:58</td></tr>
            <tr><td>2</td><td>Sam</td><td>46</td><td>2:05</td></tr>
            <tr><td>3</td><td>Lou</td><td>51</td><td>2:40</td></tr>
            <tr><td>4</td><td>Alex</td><td>58</td><td>3:12</td></tr>
          </table>
          <div class="e-coin-bas-gauche">${b("Retour", "btnRetour|QPushButton|onRetour()", "e-btn-petit")}</div>
        </div>`,
    },
    {
      id: "parametres", titre: "Paramètres",
      note: "Volume, sons, apparence du personnage. Les réglages sont enregistrés dans sauvegardes/parametres.txt.",
      html: `
        <div class="e-fond-papier">
          <div class="e-titre-ecran">Paramètres</div>
          <div class="e-reglages">
            <span>Musique</span><span class="e-curseur" data-ctrl="curseurVolume|QSlider|onVolume(int)"><i style="width:70%"></i></span>
            <span>Sons</span><span class="e-case" data-ctrl="caseSons|QCheckBox|onSons(bool)">activés</span>
            <span>Apparence</span><span class="e-champ" data-ctrl="choixSkin|QComboBox|onSkin(int)">${sp("perso_bas", 32)} Employé</span>
            <span>Lampe</span><span class="e-texte">orientée avec la souris</span>
          </div>
          <div class="e-coin-bas-gauche">${b("Retour", "btnRetour|QPushButton|onRetour()", "e-btn-petit")}</div>
        </div>`,
    },
    {
      id: "aide", titre: "Aide",
      note: "Rappel des règles du Sokoban (sujet) et des éléments du thème.",
      html: `
        <div class="e-fond-papier">
          <div class="e-titre-ecran">Aide</div>
          <div class="e-aide" data-ctrl="texteAide|QTextBrowser|">
            <div>
              <p><b>But :</b> pousser toutes les caisses sur les cibles, avec le moins de coups possible.</p>
              <p>On pousse une seule caisse à la fois, on ne tire jamais.</p>
              <p><b>Clavier :</b> flèches ou ZQSD pour bouger, U pour annuler, R pour recommencer, Échap pour la pause.</p>
              <p><b>Souris :</b> oriente la lampe torche.</p>
              <p><b>Smilers :</b> ils vivent dans le noir et s'approchent lentement dès que vous y entrez. Pointez-les avec la lampe pour les faire disparaître.</p>
            </div>
            <div class="e-legende">
              <span>${sp("perso_bas", 32)} vous</span><span>${sp("caisse", 32)} caisse</span>
              <span>${sp("cible", 32)} cible</span><span>${sp("caisse_ok", 32)} rangée</span>
              <span>${sp("trou", 32)} trou</span><span>${sp("smiler", 32)} smiler</span>
            </div>
          </div>
          <div class="e-coin-bas-gauche">${b("Retour", "btnRetour|QPushButton|onRetour()", "e-btn-petit")}</div>
        </div>`,
    },
  ];

  // Construit un écran dans un conteneur, mis à l'échelle de sa largeur.
  window.construireEcran = function (conteneur, id, options = {}) {
    const def = window.ECRANS.find((e) => e.id === id);
    if (!def) { conteneur.textContent = "Écran inconnu : " + id; return null; }
    conteneur.classList.add("ecran-cadre");
    conteneur.innerHTML = `<div class="ecran${options.noms ? " noms-visibles" : ""}">${def.html}</div>`;
    const ecran = conteneur.firstElementChild;
    conteneur.querySelectorAll("[data-sprite]").forEach((c) => {
      const px = +c.dataset.px;
      const s = Pixel.spriteAgrandi(c.dataset.sprite, px / 16, false);
      c.width = s.width;
      c.height = s.height;
      c.getContext("2d").drawImage(s, 0, 0);
    });
    conteneur.querySelectorAll("[data-scene]").forEach((el) => {
      const scene = JSON.parse(el.dataset.scene);
      const m = new Pixel.Maquette(el, Pixel.NIVEAU_DEMO, { hud: false, aide: false, interactif: false, scene });
      if (scene.visee && !scene.fin) {
        const v = document.createElement("span");
        v.className = "e-viseur";
        v.style.left = (scene.visee.x / m.largeur) * 100 + "%";
        v.style.top = (scene.visee.y / m.hauteur) * 100 + "%";
        m.racine.appendChild(v);
      }
    });
    conteneur.querySelectorAll("[data-ctrl]").forEach((el) => { el.dataset.nom = el.dataset.ctrl.split("|")[0]; });
    const ajuster = () => {
      const s = conteneur.clientWidth / 960;
      if (s > 0) ecran.style.transform = `scale(${s})`;
    };
    ajuster();
    if (window.ResizeObserver) new ResizeObserver(ajuster).observe(conteneur);
    return ecran;
  };

  // Liste des contrôles d'un écran : [{ nom, type, gestionnaire }]
  window.controlesEcran = function (id) {
    const def = window.ECRANS.find((e) => e.id === id);
    if (!def) return [];
    const vus = new Set();
    return [...def.html.matchAll(/data-ctrl="([^"]+)"/g)]
      .map((m) => m[1].split("|"))
      .filter(([nom]) => !vus.has(nom) && vus.add(nom))
      .map(([nom, type, gestionnaire]) => ({ nom, type, gestionnaire: gestionnaire || "" }));
  };
})();
