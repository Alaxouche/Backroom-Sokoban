// Rendu des sprites (assets/sprites/sprites.js) et maquette jouable.
(function () {
  "use strict";

  const DATA = window.SPRITES;
  const T = DATA.taille;
  const cache = {};

  function couleur(hexa) {
    if (!hexa) return null;
    const h = hexa.replace("#", "");
    const a = h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1;
    return `rgba(${parseInt(h.slice(0, 2), 16)},${parseInt(h.slice(2, 4), 16)},${parseInt(h.slice(4, 6), 16)},${a})`;
  }

  function nouveauCanvas(l, h) {
    const c = document.createElement("canvas");
    c.width = l;
    c.height = h;
    return c;
  }

  function dessinerLignes(ctx, lignes) {
    lignes.forEach((ligne, y) => {
      [...ligne].forEach((ch, x) => {
        const col = couleur(DATA.palette[ch]);
        if (col) {
          ctx.fillStyle = col;
          ctx.fillRect(x, y, 1, 1);
        }
      });
    });
  }

  // Renvoie un canvas 16x16 du sprite (base, recoloration et miroir gérés).
  function sprite(nom) {
    if (cache[nom]) return cache[nom];
    const s = DATA.sprites[nom];
    if (!s) throw new Error("Sprite inconnu : " + nom);
    const c = nouveauCanvas(T, T);
    const ctx = c.getContext("2d");
    if (s.mirror) {
      ctx.translate(T, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(sprite(s.mirror), 0, 0);
    } else if (s.from) {
      const src = DATA.sprites[s.from];
      if (src.base) ctx.drawImage(sprite(src.base), 0, 0);
      dessinerLignes(ctx, src.rows.map((l) => [...l].map((ch) => s.recolor[ch] || ch).join("")));
    } else {
      if (s.base) ctx.drawImage(sprite(s.base), 0, 0);
      dessinerLignes(ctx, s.rows);
    }
    cache[nom] = c;
    return c;
  }

  // Canvas agrandi (pixels nets), avec éventuellement le fond d'aperçu.
  function spriteAgrandi(nom, echelle, avecApercu) {
    const c = nouveauCanvas(T * echelle, T * echelle);
    const ctx = c.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    const fond = DATA.sprites[nom].apercu;
    if (avecApercu && fond) ctx.drawImage(sprite(fond), 0, 0, c.width, c.height);
    ctx.drawImage(sprite(nom), 0, 0, c.width, c.height);
    return c;
  }

  function motifDataURL(nom, echelle) {
    return spriteAgrandi(nom, echelle, false).toDataURL("image/png");
  }

  // Maquette interactive (temps réel)
  // Format de niveau : Sokoban classique + O trou, E porte (décor), S smiler.
  // Les colonnes >= colonneSombre sont dans le noir.
  // La logique reste sur la grille (poussée, coups) ; seuls l'affichage et les smilers sont continus.
  const NIVEAU_DEMO = {
    lignes: [
      "#############",
      "#@  #     S #",
      "# $ #  $ .  #",
      "#   $   $  OE",
      "#.     .   S#",
      "#############",
    ],
    colonneSombre: 8,
  };

  const REGLAGES = {
    vitesseJoueur: 7,      // cases par seconde (animation d'un pas)
    vitesseSmiler: 0.45,   // cases par seconde : très lent
    porteeLampe: 5,        // en cases
    demiAngleLampe: 0.42,  // radians (environ 24 degrés)
    expositionMax: 0.6,    // secondes dans le faisceau avant disparition
    rayonContact: 0.55,    // distance (en cases) qui fait perdre
  };
  const E = 2;             // résolution interne : 1 pixel de sprite = 2 pixels de canvas
  const TP = T * E;        // taille d'une case dans le canvas

  const DIRS = { haut: [-1, 0], bas: [1, 0], gauche: [0, -1], droite: [0, 1] };

  // Valeur pseudo-aléatoire fixe par case : les variantes ne changent pas d'une image à l'autre.
  function hacher(l, c) {
    let h = (l * 73856093) ^ (c * 19349663);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return (h ^ (h >>> 16)) >>> 0;
  }
  const SOLS = ["sol", "sol_m", "sol_2", "sol_2_m", "sol_3", "sol_3_m", "sol_4"];
  function varianteSol(l, c) {
    const h = hacher(l, c);
    if (h % 19 === 0) return "sol_tache";
    return SOLS[(h >>> 5) % SOLS.length];
  }
  const TOUCHES = {
    ArrowUp: "haut", ArrowDown: "bas", ArrowLeft: "gauche", ArrowRight: "droite",
    z: "haut", s: "bas", q: "gauche", d: "droite", w: "haut", a: "gauche",
  };
  const cle = (l, c) => l + "," + c;
  const mouvementReduit = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  class Maquette {
    // options : { hud, aide, interactif, scene } ; scene permet un rendu fixe (maquettes d'écrans).
    constructor(conteneur, niveau = NIVEAU_DEMO, options = {}) {
      this.opt = { hud: true, aide: true, interactif: true, ...options };
      this.niveau = niveau;
      this.hauteur = niveau.lignes.length;
      this.largeur = Math.max(...niveau.lignes.map((l) => l.length));
      this.racine = document.createElement("div");
      this.racine.className = "maquette";
      if (this.opt.interactif) this.racine.tabIndex = 0;
      this.racine.innerHTML = `
        ${this.opt.hud ? `<div class="maquette-hud">
          <span>NIVEAU <b>0</b></span>
          <span>COUPS <b data-k="coups">0</b></span>
          <span>POUSSÉES <b data-k="poussees">0</b></span>
          <span>RANGÉES <b data-k="cibles">0/0</b></span>
          <span>TEMPS <b data-k="temps">0:00</b></span>
          <span>SMILERS <b data-k="smilers">0</b></span>
          <span class="maquette-msg" data-k="msg"></span>
        </div>` : ""}
        <canvas></canvas>
        ${this.opt.aide ? `<div class="maquette-aide">Flèches / ZQSD : bouger - Souris : orienter la lampe - U : annuler - R : recommencer</div>` : ""}`;
      conteneur.appendChild(this.racine);
      this.canvas = this.racine.querySelector("canvas");
      this.canvas.width = this.largeur * TP;
      this.canvas.height = this.hauteur * TP;
      this.ctx = this.canvas.getContext("2d");
      this.ctx.imageSmoothingEnabled = false;
      this.sombre = nouveauCanvas(this.canvas.width, this.canvas.height);
      this.analyser();
      this.recommencer();

      if (this.opt.scene) {
        this.appliquerScene(this.opt.scene);
        this.dessiner(0);
        return;
      }
      this.touchesTenues = [];
      this.racine.addEventListener("keydown", (e) => {
        if (this.touche(e)) { e.preventDefault(); e.stopPropagation(); }
      });
      this.racine.addEventListener("keyup", (e) => {
        const dir = TOUCHES[e.key.length === 1 ? e.key.toLowerCase() : e.key];
        this.touchesTenues = this.touchesTenues.filter((d) => d !== dir);
      });
      this.racine.addEventListener("blur", () => { this.touchesTenues = []; });
      this.racine.addEventListener("pointerdown", () => this.racine.focus());
      this.canvas.addEventListener("pointermove", (e) => {
        const r = this.canvas.getBoundingClientRect();
        this.visee = {
          x: ((e.clientX - r.left) / r.width) * this.largeur,
          y: ((e.clientY - r.top) / r.height) * this.hauteur,
        };
      });
      this.boucle();
    }

    analyser() {
      this.fixe = [];
      this.cibles = [];
      this.depart = { caisses: [], smilers: [] };
      this.niveau.lignes.forEach((ligne, l) => {
        this.fixe[l] = [];
        for (let c = 0; c < this.largeur; c++) {
          const ch = ligne[c] || " ";
          let type = "sol";
          if (ch === "#") type = "mur";
          else if (ch === "O") type = "trou";
          else if (ch === "E") { type = "sortie"; this.sortie = [l, c]; }
          else if (ch === "." || ch === "*" || ch === "+") { type = "cible"; this.cibles.push([l, c]); }
          if (ch === "@" || ch === "+") this.depart.joueur = [l, c];
          if (ch === "$" || ch === "*") this.depart.caisses.push([l, c]);
          if (ch === "S") this.depart.smilers.push([l, c]);
          this.fixe[l][c] = type;
        }
      });
    }

    recommencer() {
      const [jl, jc] = this.depart.joueur;
      this.etat = {
        joueur: { l: jl, c: jc, x: jc + 0.5, y: jl + 0.5, dir: "bas" },
        caisses: this.depart.caisses.map(([l, c]) => ({ l, c, x: c + 0.5, y: l + 0.5 })),
        smilers: this.depart.smilers.map(([l, c]) => ({ x: c + 0.5, y: l + 0.5, expo: 0, vivant: true })),
        bouches: [],
        coups: 0,
        poussees: 0,
        fin: null,
      };
      this.historique = [];
      this.debut = null;
      this.visee = null;
      this.message("");
    }

    // Rendu fixe pour les maquettes d'écrans : { joueur:[l,c], dir, visee:{x,y}, smilers:[[x,y]], caisses:[[l,c]] }
    appliquerScene(s) {
      const e = this.etat;
      if (s.joueur) Object.assign(e.joueur, { l: s.joueur[0], c: s.joueur[1], x: s.joueur[1] + 0.5, y: s.joueur[0] + 0.5 });
      if (s.dir) e.joueur.dir = s.dir;
      if (s.caisses) e.caisses = s.caisses.map(([l, c]) => ({ l, c, x: c + 0.5, y: l + 0.5 }));
      if (s.smilers) e.smilers = s.smilers.map(([x, y, expo = 0]) => ({ x, y, expo, vivant: true }));
      if (s.visee) this.visee = s.visee;
      if (s.fin) e.fin = s.fin;
    }

    // --- règles de la grille (inchangées : principe du Sokoban) ---
    estSombre(c) { return c >= this.niveau.colonneSombre; }
    caisseEn(l, c) { return this.etat.caisses.findIndex((k) => k.l === l && k.c === c); }
    smilerEn(l, c) {
      return this.etat.smilers.some((s) => s.vivant && Math.floor(s.y) === l && Math.floor(s.x) === c);
    }
    trouOuvert(l, c) { return this.fixe[l][c] === "trou" && !this.etat.bouches.includes(cle(l, c)); }
    ciblesCouvertes() { return this.cibles.filter(([l, c]) => this.caisseEn(l, c) >= 0).length; }
    estResolu() {
      return this.etat.caisses.length > 0 && this.etat.caisses.every((k) => this.fixe[k.l][k.c] === "cible");
    }
    sortieOuverte() { return this.etat.fin === "gagne"; }
    bloquant(l, c) {
      const t = this.fixe[l] && this.fixe[l][c];
      return !t || t === "mur" || t === "sortie";
    }
    enMouvement() {
      const j = this.etat.joueur;
      return Math.abs(j.x - (j.c + 0.5)) > 0.01 || Math.abs(j.y - (j.l + 0.5)) > 0.01;
    }

    jouer(dir) {
      if (this.etat.fin || this.enMouvement()) return;
      const [dl, dc] = DIRS[dir];
      const j = this.etat.joueur;
      const n = [j.l + dl, j.c + dc];
      j.dir = dir;
      if (this.bloquant(...n) || this.trouOuvert(...n)) return this.refus("Bloqué");
      const avant = this.instantane();
      const ic = this.caisseEn(...n);
      if (ic >= 0) {
        const d = [n[0] + dl, n[1] + dc];
        if (this.bloquant(...d) || this.caisseEn(...d) >= 0 || this.smilerEn(...d)) {
          return this.refus("La caisse ne bouge pas");
        }
        const k = this.etat.caisses[ic];
        if (this.trouOuvert(...d)) {
          this.etat.caisses.splice(ic, 1);
          this.etat.bouches.push(cle(...d));
          this.message("La caisse tombe dans le trou...");
        } else {
          k.l = d[0];
          k.c = d[1];
          this.message("");
        }
        this.etat.poussees++;
      } else {
        this.message("");
      }
      this.historique.push(avant);
      j.l = n[0];
      j.c = n[1];
      this.etat.coups++;
      if (!this.debut) this.debut = performance.now();
      if (this.estResolu()) {
        this.etat.fin = "gagne";
        this.etat.temps = this.tempsEcoule();
        this.message(`Niveau réussi en ${this.etat.coups} coups ! La porte s'ouvre...`);
      }
    }

    instantane() { return JSON.stringify(this.etat); }

    annuler() {
      if (this.etat.fin === "gagne") return this.refus("Niveau réussi : R pour rejouer");
      if (!this.historique.length) return this.refus("Rien à annuler");
      this.etat = JSON.parse(this.historique.pop());
      // après une annulation, tout se replace immédiatement sur sa case
      const j = this.etat.joueur;
      j.x = j.c + 0.5;
      j.y = j.l + 0.5;
      this.etat.caisses.forEach((k) => { k.x = k.c + 0.5; k.y = k.l + 0.5; });
      this.message("Coup annulé");
    }

    refus(texte) {
      this.message(texte);
      if (!mouvementReduit()) {
        this.canvas.classList.remove("secoue");
        void this.canvas.offsetWidth;
        this.canvas.classList.add("secoue");
      }
    }

    tempsEcoule() {
      if (!this.debut) return 0;
      return this.etat.fin === "gagne" ? this.etat.temps : performance.now() - this.debut;
    }

    message(t) {
      const el = this.racine.querySelector('[data-k="msg"]');
      if (el) el.textContent = t;
    }

    touche(e) {
      if (e.ctrlKey && e.key.toLowerCase() === "z") { this.annuler(); return true; }
      if (e.ctrlKey || e.metaKey || e.altKey) return false;
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (TOUCHES[k]) {
        const dir = TOUCHES[k];
        this.touchesTenues = this.touchesTenues.filter((d) => d !== dir).concat(dir);
        this.jouer(dir);
        return true;
      }
      if (k === "u") { this.annuler(); return true; }
      if (k === "r") { this.recommencer(); return true; }
      return false;
    }

    // --- temps réel ---
    mettreAJour(dt) {
      const e = this.etat;
      // 1. animation fluide du joueur et des caisses vers leur case
      const pas = REGLAGES.vitesseJoueur * dt;
      const glisser = (o) => {
        const cx = o.c + 0.5, cy = o.l + 0.5;
        const dx = cx - o.x, dy = cy - o.y;
        const d = Math.hypot(dx, dy);
        if (d <= Math.max(pas, 1e-6)) { o.x = cx; o.y = cy; } else { o.x += (dx / d) * pas; o.y += (dy / d) * pas; }
      };
      glisser(e.joueur);
      e.caisses.forEach(glisser);
      // touche maintenue : on enchaîne les pas dès que le joueur est arrivé
      if (!this.enMouvement() && this.touchesTenues.length) this.jouer(this.touchesTenues[this.touchesTenues.length - 1]);
      if (e.fin) return;

      // 2. smilers : poursuite lente, seulement dans le noir, seulement si le joueur y est
      const joueurDansLeNoir = this.estSombre(e.joueur.c);
      for (const s of e.smilers) {
        if (!s.vivant) continue;
        if (joueurDansLeNoir) this.poursuivre(s, dt);
        // 3. lampe torche : un smiler dans le faisceau disparaît après une courte exposition
        if (this.estEclaire(s.x, s.y)) s.expo += dt;
        else s.expo = Math.max(0, s.expo - dt);
        if (s.expo >= REGLAGES.expositionMax) { s.vivant = false; this.message("Le smiler disparaît dans la lumière."); }
        // 4. contact = partie perdue
        if (s.vivant && Math.hypot(s.x - e.joueur.x, s.y - e.joueur.y) < REGLAGES.rayonContact) {
          e.fin = "perdu";
          this.message("Un smiler vous a attrapé. U : annuler, R : recommencer");
        }
      }
    }

    praticablePourSmiler(l, c) {
      return this.estSombre(c) && !this.bloquant(l, c) && !this.trouOuvert(l, c) && this.caisseEn(l, c) < 0;
    }

    // Chemin le plus court (parcours en largeur) dans les cases sombres, puis avance vers la case suivante.
    poursuivre(s, dt) {
      const j = this.etat.joueur;
      const depart = [Math.floor(s.y), Math.floor(s.x)];
      const but = cle(j.l, j.c);
      const precedent = { [cle(...depart)]: null };
      const file = [depart];
      let trouve = false;
      while (file.length && !trouve) {
        const [l, c] = file.shift();
        for (const [dl, dc] of Object.values(DIRS)) {
          const n = [l + dl, c + dc], k = cle(...n);
          if (k in precedent) continue;
          if (k !== but && !this.praticablePourSmiler(...n)) continue;
          precedent[k] = [l, c];
          if (k === but) { trouve = true; break; }
          file.push(n);
        }
      }
      let cible = { x: j.x, y: j.y };
      if (trouve) {
        let k = but, etape = [j.l, j.c];
        while (precedent[k] && cle(...precedent[k]) !== cle(...depart)) { etape = precedent[k]; k = cle(...etape); }
        if (cle(...etape) !== but) cible = { x: etape[1] + 0.5, y: etape[0] + 0.5 };
      } else {
        return; // pas de chemin dans le noir : le smiler attend
      }
      const dx = cible.x - s.x, dy = cible.y - s.y, d = Math.hypot(dx, dy);
      const pas = Math.min(d, REGLAGES.vitesseSmiler * dt);
      if (d > 0.001) { s.x += (dx / d) * pas; s.y += (dy / d) * pas; }
    }

    angleLampe() {
      const j = this.etat.joueur;
      if (this.visee) return Math.atan2(this.visee.y - j.y, this.visee.x - j.x);
      const [dl, dc] = DIRS[j.dir];
      return Math.atan2(dl, dc);
    }

    estEclaire(x, y) {
      const j = this.etat.joueur;
      const dx = x - j.x, dy = y - j.y, d = Math.hypot(dx, dy);
      if (d > REGLAGES.porteeLampe) return false;
      let ecart = Math.atan2(dy, dx) - this.angleLampe();
      ecart = Math.atan2(Math.sin(ecart), Math.cos(ecart));
      if (Math.abs(ecart) > REGLAGES.demiAngleLampe && d > 0.6) return false;
      // la lumière ne traverse ni les murs ni les caisses
      for (let t = 0.1; t < d - 0.3; t += 0.15) {
        const px = j.x + (dx / d) * t, py = j.y + (dy / d) * t;
        const l = Math.floor(py), c = Math.floor(px);
        if (this.bloquant(l, c) || this.caisseEn(l, c) >= 0) return false;
      }
      return true;
    }

    // --- rendu ---
    // Le bord du niveau et la porte comptent comme des murs pour l'orientation.
    estMur(l, c) {
      if (l < 0 || c < 0 || l >= this.hauteur || c >= this.largeur) return true;
      const t = this.fixe[l][c];
      return t === "mur" || t === "sortie";
    }

    // Tuile de mur choisie selon les 4 voisins, puis coins intérieurs et décor éventuel.
    tuilesMur(l, c) {
      const m = (dl, dc) => this.estMur(l + dl, c + dc);
      const n = m(-1, 0), e = m(0, 1), s = m(1, 0), o = m(0, -1);
      const noms = ["mur_" + [n, e, s, o].map((b) => (b ? 1 : 0)).join("")];
      if (n && o && !m(-1, -1)) noms.push("mur_coin_no");
      if (n && e && !m(-1, 1)) noms.push("mur_coin_ne");
      if (s && o && !m(1, -1)) noms.push("mur_coin_so");
      if (s && e && !m(1, 1)) noms.push("mur_coin_se");
      if (!s) {
        const h = hacher(l, c) % 13;
        const deco = ["mur_deco_tache", "mur_deco_fissure", "mur_deco_dechire", "mur_deco_prise"][h];
        if (deco) noms.push(deco);
      }
      return noms;
    }

    dessiner(temps) {
      const ctx = this.ctx, e = this.etat;
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      for (let l = 0; l < this.hauteur; l++) {
        for (let c = 0; c < this.largeur; c++) {
          const x = c * TP, y = l * TP;
          let t = this.fixe[l][c];
          if (t === "mur") {
            for (const nom of this.tuilesMur(l, c)) ctx.drawImage(sprite(nom), x, y, TP, TP);
            continue;
          }
          if (t === "trou" && e.bouches.includes(cle(l, c))) t = "trou_bouche";
          if (t === "sortie" && this.sortieOuverte()) t = "sortie_ouverte";
          if (t === "sol") t = varianteSol(l, c);
          ctx.drawImage(sprite(t), x, y, TP, TP);
          if (t !== "sortie" && t !== "sortie_ouverte" && this.estMur(l - 1, c)) {
            ctx.drawImage(sprite("ombre_mur"), x, y, TP, TP);
          }
        }
      }
      const poser = (nom, x, y, alpha = 1) => {
        ctx.globalAlpha = alpha;
        ctx.drawImage(sprite(nom), Math.round((x - 0.5) * TP), Math.round((y - 0.5) * TP), TP, TP);
        ctx.globalAlpha = 1;
      };
      e.caisses.forEach((k) => poser(this.fixe[k.l][k.c] === "cible" && !this.enMouvementObjet(k) ? "caisse_ok" : "caisse", k.x, k.y));
      e.smilers.forEach((s) => {
        if (!s.vivant) return;
        const f = s.expo / REGLAGES.expositionMax;
        poser(f > 0.15 ? "smiler_eclaire" : "smiler", s.x, s.y, 1 - 0.8 * f);
      });
      poser("perso_" + e.joueur.dir, e.joueur.x, e.joueur.y);
      this.dessinerLumiere(temps);
      if (e.fin === "perdu") {
        ctx.fillStyle = "rgba(140,10,10,0.35)";
        ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
      }
      this.majHud();
    }

    enMouvementObjet(o) { return Math.abs(o.x - (o.c + 0.5)) > 0.05 || Math.abs(o.y - (o.l + 0.5)) > 0.05; }

    dessinerLumiere(temps) {
      const s = this.sombre.getContext("2d");
      const j = this.etat.joueur;
      const cx = j.x * TP, cy = j.y * TP;
      const x0 = this.niveau.colonneSombre * TP;
      const angle = this.angleLampe();
      const portee = REGLAGES.porteeLampe * TP;
      const vacille = !mouvementReduit() && this.opt.interactif && Math.sin(temps / 97) > 0.985 ? 0.8 : 1;

      s.globalCompositeOperation = "source-over";
      s.clearRect(0, 0, this.sombre.width, this.sombre.height);
      s.fillStyle = "rgba(6,5,2,0.95)";
      s.fillRect(x0, 0, this.sombre.width - x0, this.sombre.height);
      const bord = s.createLinearGradient(x0 - TP, 0, x0, 0);
      bord.addColorStop(0, "rgba(6,5,2,0)");
      bord.addColorStop(1, "rgba(6,5,2,0.6)");
      s.fillStyle = bord;
      s.fillRect(x0 - TP, 0, TP, this.sombre.height);

      // trouée : petit halo autour du joueur + cône de la lampe vers la souris
      s.globalCompositeOperation = "destination-out";
      const halo = s.createRadialGradient(cx, cy, 2, cx, cy, TP * 1.1);
      halo.addColorStop(0, "rgba(0,0,0,0.9)");
      halo.addColorStop(1, "rgba(0,0,0,0)");
      s.fillStyle = halo;
      s.fillRect(cx - TP * 1.2, cy - TP * 1.2, TP * 2.4, TP * 2.4);
      const cone = s.createRadialGradient(cx, cy, 4, cx, cy, portee * vacille);
      cone.addColorStop(0, "rgba(0,0,0,1)");
      cone.addColorStop(0.7, "rgba(0,0,0,0.85)");
      cone.addColorStop(1, "rgba(0,0,0,0)");
      s.fillStyle = cone;
      s.beginPath();
      s.moveTo(cx, cy);
      s.arc(cx, cy, portee * vacille, angle - REGLAGES.demiAngleLampe, angle + REGLAGES.demiAngleLampe);
      s.closePath();
      s.fill();
      this.ctx.drawImage(this.sombre, 0, 0);

      // faisceau visible aussi dans la zone éclairée (léger)
      const ctx = this.ctx;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const teinte = ctx.createRadialGradient(cx, cy, 4, cx, cy, portee);
      teinte.addColorStop(0, "rgba(255,240,190,0.16)");
      teinte.addColorStop(1, "rgba(255,240,190,0)");
      ctx.fillStyle = teinte;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, portee, angle - REGLAGES.demiAngleLampe, angle + REGLAGES.demiAngleLampe);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // panneau EXIT lumineux, visible même dans le noir
      if (this.sortie) {
        const ex = this.sortie[1] * TP + TP / 2, ey = this.sortie[0] * TP + 3 * E;
        const lg = ctx.createRadialGradient(ex, ey, 1, ex, ey, TP);
        lg.addColorStop(0, "rgba(60,220,110,0.55)");
        lg.addColorStop(1, "rgba(60,220,110,0)");
        ctx.fillStyle = lg;
        ctx.fillRect(ex - TP, ey - TP, TP * 2, TP * 2);
        ctx.drawImage(sprite("sortie_ouverte"), 0, 0, T, 5, this.sortie[1] * TP, this.sortie[0] * TP, TP, 5 * E);
      }
    }

    majHud() {
      if (!this.opt.hud) return;
      const e = this.etat;
      const hud = (k, v) => { const el = this.racine.querySelector(`[data-k="${k}"]`); if (el) el.textContent = v; };
      hud("coups", e.coups);
      hud("poussees", e.poussees);
      hud("cibles", this.ciblesCouvertes() + "/" + this.cibles.length);
      hud("smilers", e.smilers.filter((s) => s.vivant).length);
      const sec = Math.floor(this.tempsEcoule() / 1000);
      hud("temps", Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0"));
      this.racine.classList.toggle("perdu", e.fin === "perdu");
      this.racine.classList.toggle("gagne", e.fin === "gagne");
    }

    boucle() {
      let precedent = performance.now();
      const tic = (t) => {
        if (!this.racine.isConnected) return;
        // le premier horodatage peut précéder performance.now() : dt jamais négatif
        const dt = Math.max(0, Math.min(0.05, (t - precedent) / 1000));
        precedent = t;
        if (this.racine.offsetParent !== null) {
          this.mettreAJour(dt);
          this.dessiner(t);
        }
        requestAnimationFrame(tic);
      };
      requestAnimationFrame(tic);
    }
  }

  window.Pixel = { sprite, spriteAgrandi, motifDataURL, Maquette, NIVEAU_DEMO, REGLAGES, DATA };
})();
