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

  // Maquette jouable
  // Format de niveau : format Sokoban classique + O = trou, E = sortie,
  // P = objet parasite. Les colonnes >= colonneSombre sont dans le noir.
  const NIVEAU_DEMO = {
    lignes: [
      "#############",
      "#@  #     P #",
      "# $ #  $ .  #",
      "#   $   $  OE",
      "#.     .    #",
      "#############",
    ],
    colonneSombre: 8,
  };

  const DIRS = {
    haut: [-1, 0],
    bas: [1, 0],
    gauche: [0, -1],
    droite: [0, 1],
  };
  const TOUCHES = {
    ArrowUp: "haut", ArrowDown: "bas", ArrowLeft: "gauche", ArrowRight: "droite",
    z: "haut", s: "bas", q: "gauche", d: "droite",
    w: "haut", a: "gauche",
  };
  const cle = (l, c) => l + "," + c;
  const mouvementReduit = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  class Maquette {
    constructor(conteneur, niveau = NIVEAU_DEMO) {
      this.niveau = niveau;
      this.hauteur = niveau.lignes.length;
      this.largeur = Math.max(...niveau.lignes.map((l) => l.length));
      this.racine = document.createElement("div");
      this.racine.className = "maquette";
      this.racine.tabIndex = 0;
      this.racine.innerHTML = `
        <div class="maquette-hud">
          <span>NIVEAU <b>0</b></span>
          <span>COUPS <b data-k="coups">0</b></span>
          <span>POUSSÉES <b data-k="poussees">0</b></span>
          <span>RANGÉES <b data-k="cibles">0/0</b></span>
          <span>TEMPS <b data-k="temps">0:00</b></span>
          <span class="maquette-msg" data-k="msg"></span>
        </div>
        <canvas></canvas>
        <div class="maquette-aide">Flèches / ZQSD : bouger - U : annuler - R : recommencer</div>`;
      conteneur.appendChild(this.racine);
      this.canvas = this.racine.querySelector("canvas");
      this.canvas.width = this.largeur * T;
      this.canvas.height = this.hauteur * T;
      this.ctx = this.canvas.getContext("2d");
      this.ctx.imageSmoothingEnabled = false;
      this.sombre = nouveauCanvas(this.canvas.width, this.canvas.height);
      this.analyser();
      this.recommencer();
      this.racine.addEventListener("keydown", (e) => {
        if (this.touche(e)) {
          e.preventDefault();
          e.stopPropagation();
        }
      });
      this.racine.addEventListener("pointerdown", () => this.racine.focus());
      const minuteur = setInterval(() => {
        if (!this.racine.isConnected) clearInterval(minuteur);
        else this.majTemps();
      }, 500);
      this.boucle();
    }

    analyser() {
      this.fixe = [];
      this.cibles = [];
      this.trous = [];
      this.depart = { caisses: [], parasites: [] };
      this.niveau.lignes.forEach((ligne, l) => {
        this.fixe[l] = [];
        for (let c = 0; c < this.largeur; c++) {
          const ch = ligne[c] || " ";
          let type = "sol";
          if (ch === "#") type = "mur";
          else if (ch === "O") { type = "trou"; this.trous.push(cle(l, c)); }
          else if (ch === "E") { type = "sortie"; this.sortie = [l, c]; }
          else if (ch === "." || ch === "*" || ch === "+") { type = "cible"; this.cibles.push([l, c]); }
          if (ch === "@" || ch === "+") this.depart.joueur = [l, c];
          if (ch === "$" || ch === "*") this.depart.caisses.push([l, c]);
          if (ch === "P") this.depart.parasites.push([l, c]);
          this.fixe[l][c] = type;
        }
      });
    }

    recommencer() {
      this.etat = {
        joueur: [...this.depart.joueur],
        orientation: "bas",
        caisses: this.depart.caisses.map((p) => [...p]),
        parasites: this.depart.parasites.map((p) => [...p]),
        bouches: [],
        coups: 0,
        poussees: 0,
        fin: null,
      };
      this.historique = [];
      this.debut = null;
      this.message("");
      this.dessiner();
    }

    // --- règles -------------------------------------------------------
    estSombre(l, c) { return c >= this.niveau.colonneSombre; }
    caisseEn(l, c) { return this.etat.caisses.findIndex((p) => p[0] === l && p[1] === c); }
    parasiteEn(l, c) { return this.etat.parasites.findIndex((p) => p[0] === l && p[1] === c); }
    trouOuvert(l, c) {
      return this.fixe[l][c] === "trou" && !this.etat.bouches.includes(cle(l, c));
    }
    ciblesCouvertes() { return this.cibles.filter(([l, c]) => this.caisseEn(l, c) >= 0).length; }
    // Règle du sujet : niveau réussi quand toutes les caisses (restantes) sont sur une cible.
    estResolu() {
      return this.etat.caisses.length > 0 && this.etat.caisses.every(([l, c]) => this.fixe[l][c] === "cible");
    }
    // La sortie est un décor : la porte s'ouvre quand le niveau est réussi.
    sortieOuverte() { return this.etat.fin === "gagne"; }
    bloquant(l, c) {
      const t = this.fixe[l] && this.fixe[l][c];
      return !t || t === "mur" || t === "sortie";
    }
    tempsEcoule() {
      if (!this.debut) return 0;
      return this.etat.fin === "gagne" ? this.etat.temps : Date.now() - this.debut;
    }

    jouer(dir) {
      if (this.etat.fin) return;
      const [dl, dc] = DIRS[dir];
      const [l, c] = this.etat.joueur;
      const n = [l + dl, c + dc];
      this.etat.orientation = dir;
      const avant = JSON.stringify(this.etat);

      if (this.bloquant(...n) || this.trouOuvert(...n)) return this.refus("Bloqué");
      const ic = this.caisseEn(...n);
      if (ic >= 0) {
        const d = [n[0] + dl, n[1] + dc];
        if (this.bloquant(...d) || this.fixe[d[0]][d[1]] === "sortie" ||
            this.caisseEn(...d) >= 0 || this.parasiteEn(...d) >= 0) {
          return this.refus("La caisse ne bouge pas");
        }
        if (this.trouOuvert(...d)) {
          this.etat.caisses.splice(ic, 1);
          this.etat.bouches.push(cle(...d));
          this.message("La caisse tombe dans le trou...");
        } else {
          this.etat.caisses[ic] = d;
          this.message("");
        }
        this.etat.poussees++;
      } else {
        this.message("");
      }
      this.historique.push(avant);
      this.etat.joueur = n;
      this.etat.coups++;

      if (!this.debut) this.debut = Date.now();
      if (this.parasiteEn(...n) >= 0) return this.perdre();
      if (this.estResolu()) {
        this.etat.fin = "gagne";
        this.etat.temps = this.tempsEcoule();
        this.message(`Niveau réussi en ${this.etat.coups} coups ! La porte s'ouvre...`);
        return this.dessiner();
      }
      if (this.etat.coups % 2 === 0) this.bougerParasites();
      if (this.parasiteEn(...this.etat.joueur) >= 0) return this.perdre();
      this.dessiner();
    }

    bougerParasites() {
      this.etat.parasites = this.etat.parasites.map(([l, c]) => {
        const options = Object.values(DIRS)
          .map(([dl, dc]) => [l + dl, c + dc])
          .filter(([nl, nc]) =>
            this.estSombre(nl, nc) && !this.bloquant(nl, nc) && this.fixe[nl][nc] !== "sortie" &&
            !this.trouOuvert(nl, nc) && this.caisseEn(nl, nc) < 0 && this.parasiteEn(nl, nc) < 0);
        if (!options.length) return [l, c];
        return options[Math.floor(Math.random() * options.length)];
      });
    }

    perdre() {
      this.etat.fin = "perdu";
      this.message("GAME OVER - le parasite vous a eu (U pour annuler)");
      this.dessiner();
    }

    annuler() {
      if (this.etat.fin === "gagne") return this.refus("Niveau réussi : R pour rejouer");
      if (!this.historique.length) return this.refus("Rien à annuler");
      this.etat = JSON.parse(this.historique.pop());
      this.message("Coup annulé");
      this.dessiner();
    }

    refus(texte) {
      this.message(texte);
      if (!mouvementReduit()) {
        this.canvas.classList.remove("secoue");
        void this.canvas.offsetWidth;
        this.canvas.classList.add("secoue");
      }
      this.dessiner();
    }

    majTemps() {
      const el = this.racine.querySelector('[data-k="temps"]');
      if (!el) return;
      const s = Math.floor(this.tempsEcoule() / 1000);
      el.textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
    }

    message(t) {
      const el = this.racine.querySelector('[data-k="msg"]');
      if (el) el.textContent = t;
    }

    touche(e) {
      if (e.ctrlKey && e.key.toLowerCase() === "z") { this.annuler(); return true; }
      if (e.ctrlKey || e.metaKey || e.altKey) return false;
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (TOUCHES[k]) { this.jouer(TOUCHES[k]); return true; }
      if (k === "u") { this.annuler(); return true; }
      if (k === "r") { this.recommencer(); return true; }
      return false;
    }

    // --- rendu --------------------------------------------------------
    dessiner() {
      const ctx = this.ctx;
      const e = this.etat;
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      for (let l = 0; l < this.hauteur; l++) {
        for (let c = 0; c < this.largeur; c++) {
          let t = this.fixe[l][c];
          if (t === "trou" && e.bouches.includes(cle(l, c))) t = "trou_bouche";
          if (t === "sortie" && this.sortieOuverte()) t = "sortie_ouverte";
          if (t === "sol" && (l * 7 + c * 3) % 11 === 0) t = "sol_tache";
          ctx.drawImage(sprite(t), c * T, l * T);
        }
      }
      e.caisses.forEach(([l, c]) => {
        const surCible = this.fixe[l][c] === "cible";
        ctx.drawImage(sprite(surCible ? "caisse_ok" : "caisse"), c * T, l * T);
      });
      e.parasites.forEach(([l, c]) => ctx.drawImage(sprite("parasite"), c * T, l * T));
      const [jl, jc] = e.joueur;
      ctx.drawImage(sprite("perso_" + e.orientation), jc * T, jl * T);

      this.dessinerObscurite(1);

      const hud = (k, v) => { const el = this.racine.querySelector(`[data-k="${k}"]`); if (el) el.textContent = v; };
      hud("coups", e.coups);
      hud("poussees", e.poussees);
      hud("cibles", this.ciblesCouvertes() + "/" + this.cibles.length);
      this.majTemps();
      this.racine.classList.toggle("perdu", e.fin === "perdu");
      this.racine.classList.toggle("gagne", e.fin === "gagne");
    }

    dessinerObscurite(flicker) {
      const s = this.sombre.getContext("2d");
      const x0 = this.niveau.colonneSombre * T;
      s.globalCompositeOperation = "source-over";
      s.clearRect(0, 0, this.sombre.width, this.sombre.height);
      s.fillStyle = "rgba(6,5,2,0.94)";
      s.fillRect(x0, 0, this.sombre.width - x0, this.sombre.height);
      // dégradé de bord entre zone éclairée et zone sombre
      const bord = s.createLinearGradient(x0 - T, 0, x0, 0);
      bord.addColorStop(0, "rgba(6,5,2,0)");
      bord.addColorStop(1, "rgba(6,5,2,0.6)");
      s.fillStyle = bord;
      s.fillRect(x0 - T, 0, T, this.sombre.height);
      // lampe torche
      const [jl, jc] = this.etat.joueur;
      const cx = jc * T + T / 2, cy = jl * T + T / 2;
      const r = T * 2.6 * flicker;
      const g = s.createRadialGradient(cx, cy, 2, cx, cy, r);
      g.addColorStop(0, "rgba(0,0,0,1)");
      g.addColorStop(0.55, "rgba(0,0,0,0.85)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      s.globalCompositeOperation = "destination-out";
      s.fillStyle = g;
      s.beginPath();
      s.arc(cx, cy, r, 0, Math.PI * 2);
      s.fill();
      this.ctx.drawImage(this.sombre, 0, 0);
      // lueur verte du panneau EXIT, visible même dans le noir
      if (this.sortie) {
        const ex = this.sortie[1] * T + T / 2, ey = this.sortie[0] * T + 3;
        const lg = this.ctx.createRadialGradient(ex, ey, 1, ex, ey, T);
        lg.addColorStop(0, "rgba(60,220,110,0.55)");
        lg.addColorStop(1, "rgba(60,220,110,0)");
        this.ctx.fillStyle = lg;
        this.ctx.fillRect(ex - T, ey - T, T * 2, T * 2);
        this.ctx.drawImage(sprite("sortie_ouverte"), 0, 0, T, 5, this.sortie[1] * T, this.sortie[0] * T, T, 5);
      }
    }

    // Grésillement des néons : petite variation de la lampe (désactivé si mouvement réduit).
    boucle() {
      if (mouvementReduit()) return;
      let prochain = 0;
      const tick = (t) => {
        if (!this.racine.isConnected) return;
        if (t > prochain && this.racine.offsetParent !== null) {
          const vacille = Math.random() < 0.08;
          this.dessiner();
          if (vacille) this.dessinerObscurite(0.75);
          prochain = t + (vacille ? 90 : 400 + Math.random() * 900);
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }

  window.Pixel = { sprite, spriteAgrandi, motifDataURL, Maquette, NIVEAU_DEMO, DATA };
})();
