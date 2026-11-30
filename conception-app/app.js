// Atelier de conception Backroom Sokoban : éditeur de diagrammes, galerie de sprites,
// maquette et mode présentation.
(function () {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const CLE_STOCKAGE = "backroom-sokoban-conception-v1";

  // Utilitaires
  function toast(texte) {
    const t = $("#toast");
    t.textContent = texte;
    t.classList.add("visible");
    clearTimeout(toast.minuteur);
    toast.minuteur = setTimeout(() => t.classList.remove("visible"), 1800);
  }

  function telecharger(nomFichier, contenu, type) {
    const blob = contenu instanceof Blob ? contenu : new Blob([contenu], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = nomFichier;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function nomFichier(t) {
    return t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase() || "diagramme";
  }

  function lireStockage() {
    try { return JSON.parse(localStorage.getItem(CLE_STOCKAGE)) || null; } catch (e) { return null; }
  }
  function ecrireStockage(donnees) {
    try { localStorage.setItem(CLE_STOCKAGE, JSON.stringify(donnees)); } catch (e) { /* navigation privée */ }
  }

  // Mermaid
  mermaid.initialize({
    startOnLoad: false,
    securityLevel: "strict",
    suppressErrorRendering: true,
    theme: "base",
    htmlLabels: false,
    flowchart: { htmlLabels: false, curve: "basis" },
    class: { htmlLabels: false },
    sequence: { mirrorActors: false },
    themeVariables: {
      fontFamily: '"IBM Plex Sans", "Segoe UI", sans-serif',
      fontSize: "14px",
      primaryColor: "#f3e9bd",
      primaryBorderColor: "#3b3220",
      primaryTextColor: "#1d1a14",
      secondaryColor: "#e4d494",
      tertiaryColor: "#fbf6e2",
      lineColor: "#3b3220",
      textColor: "#1d1a14",
      noteBkgColor: "#fff4b8",
      noteBorderColor: "#b09a44",
      noteTextColor: "#1d1a14",
      actorBkg: "#f3e9bd",
      actorBorder: "#3b3220",
      labelBoxBkgColor: "#e4d494",
      clusterBkg: "#fbf6e2",
      clusterBorder: "#b09a44",
      edgeLabelBackground: "#f5efd6",
    },
  });

  let fileRendu = Promise.resolve();
  let compteurRendu = 0;
  // Les rendus Mermaid sont faits un par un (Mermaid n'aime pas les rendus simultanés).
  function rendreMermaid(code) {
    const tache = fileRendu.then(async () => {
      const id = "mmd" + ++compteurRendu;
      try {
        const { svg } = await mermaid.render(id, code);
        return svg;
      } finally {
        const reste = document.getElementById("d" + id) || document.getElementById(id);
        if (reste && !reste.closest(".papier, .diag-cadre")) reste.remove();
      }
    });
    fileRendu = tache.catch(() => {});
    return tache;
  }

  function tailleNaturelle(svgEl) {
    const vb = svgEl.viewBox && svgEl.viewBox.baseVal;
    if (vb && vb.width) return { l: vb.width, h: vb.height };
    const r = svgEl.getBoundingClientRect();
    return { l: r.width || 800, h: r.height || 600 };
  }

  function messageErreur(e) {
    const brut = (e && (e.message || e.str || String(e))) || "Erreur inconnue";
    return brut.replace(/^Error: /, "");
  }

  // Données : diagrammes par défaut + modifications locales
  const DEFAUTS = window.DIAGRAMMES_DEFAUT;
  const defautParId = Object.fromEntries(DEFAUTS.map((d) => [d.id, d]));
  let diagrammes = [];
  let courantId = null;

  function charger(donnees) {
    const stock = donnees && Array.isArray(donnees.diagrammes) ? donnees.diagrammes : [];
    const stockParId = Object.fromEntries(stock.map((d) => [d.id, d]));
    diagrammes = DEFAUTS.map((d) => {
      const s = stockParId[d.id];
      // Copie locale jamais modifiée : on prend la version par défaut la plus récente.
      const modifie = s && (s.base ? empreinte(s) !== s.base
        : empreinte(s) !== empreinte(d) && !ANCIENNES_EMPREINTES.includes(empreinte(s)));
      return modifie
        ? { ...d, titre: s.titre, notes: s.notes, code: s.code, base: s.base || "ancienne", perso: false }
        : { ...d, base: empreinte(d), perso: false };
    });
    stock.filter((d) => !defautParId[d.id]).forEach((d) => diagrammes.push({ ...d, perso: true }));
    courantId = (donnees && donnees.courant && diagrammes.some((d) => d.id === donnees.courant))
      ? donnees.courant : diagrammes[0].id;
  }

  function sauver() {
    ecrireStockage({
      version: 1,
      courant: courantId,
      diagrammes: diagrammes.map(({ id, titre, groupe, description, notes, code, base }) =>
        ({ id, titre, groupe, description, notes, code, base })),
    });
  }

  // Empreinte d'un diagramme : sert à savoir si une copie locale a été modifiée par l'utilisateur.
  function empreinte(d) {
    let x = 5381;
    for (const c of d.titre + "\u0000" + (d.notes || "") + "\u0000" + d.code) x = ((x * 33) ^ c.codePointAt(0)) >>> 0;
    return x.toString(36);
  }
  // Versions par défaut précédentes : une copie locale identique est remplacée automatiquement.
  const ANCIENNES_EMPREINTES = [
    "1st3oho", "kq9e70", "1bp6i81",                       // 1re version
    "1mq3hfh", "ntxcgl", "fj7ejz", "1iz8df5", "ub6umc", "scg6me", // avant l'alignement sur le sujet
    "1cv0t35", "g2v8il", "n85kv0", "rfyuo2", "1mn9h70", "hsyhrw", "mxv8k1", "1kk0oek", "kuksw9", // avant le nettoyage typographique
    "pns3nf", // cas d'utilisation avec chevrons mal affichés
    "1sgajhw", "gz3nnp", "15ju6nv", "1byref9", "1pj8edx", // avant temps réel, lampe et smilers
  ];

  const courant = () => diagrammes.find((d) => d.id === courantId);
  const estModifie = (d) => !d.perso && defautParId[d.id] &&
    (d.code !== defautParId[d.id].code || d.titre !== defautParId[d.id].titre || d.notes !== defautParId[d.id].notes);

  // Vue "Diagrammes"
  const apercu = $("#apercu");
  let zoom = 1;
  let zoomAuto = true;

  function afficherListe() {
    const liste = $("#liste-diagrammes");
    liste.innerHTML = "";
    const groupes = [];
    diagrammes.forEach((d) => {
      const g = d.perso ? "Mes diagrammes" : d.groupe;
      if (!groupes.includes(g)) groupes.push(g);
    });
    groupes.forEach((g) => {
      const titre = document.createElement("div");
      titre.className = "groupe-titre";
      titre.textContent = g;
      liste.appendChild(titre);
      diagrammes.filter((d) => (d.perso ? "Mes diagrammes" : d.groupe) === g).forEach((d) => {
        const b = document.createElement("button");
        b.className = "item-diagramme" + (d.id === courantId ? " actif" : "");
        b.textContent = d.titre;
        if (estModifie(d)) {
          const p = document.createElement("span");
          p.className = "pastille";
          p.title = "Modifié par rapport à la version de départ";
          b.appendChild(p);
        }
        b.addEventListener("click", () => selectionner(d.id));
        liste.appendChild(b);
      });
    });
  }

  function selectionner(id) {
    courantId = id;
    const d = courant();
    $("#titre-diagramme").value = d.titre;
    $("#desc-diagramme").textContent = d.description || "";
    $("#code").value = d.code;
    $("#notes").value = d.notes || "";
    $("#btn-supprimer").hidden = !d.perso;
    $("#btn-reinit").hidden = d.perso;
    zoomAuto = true;
    afficherListe();
    rendreApercu();
    sauver();
  }

  let dernierRendu = 0;
  async function rendreApercu() {
    const d = courant();
    const numero = ++dernierRendu;
    apercu.classList.add("en-cours");
    try {
      await mermaid.parse(d.code);
      const svg = await rendreMermaid(d.code);
      if (numero !== dernierRendu) return;
      apercu.innerHTML = svg;
      $("#erreur").hidden = true;
      appliquerZoom();
    } catch (e) {
      if (numero !== dernierRendu) return;
      $("#erreur").hidden = false;
      $("#erreur").textContent = "Erreur : " + messageErreur(e);
    } finally {
      if (numero === dernierRendu) apercu.classList.remove("en-cours");
    }
  }

  function appliquerZoom() {
    const svg = $("svg", apercu);
    if (!svg) return;
    const { l, h } = tailleNaturelle(svg);
    if (zoomAuto) {
      const dispoL = apercu.clientWidth - 32, dispoH = apercu.clientHeight - 32;
      zoom = Math.max(0.2, Math.min(2, dispoL / l, dispoH / h));
    }
    svg.removeAttribute("style");
    svg.setAttribute("width", Math.round(l * zoom));
    svg.setAttribute("height", Math.round(h * zoom));
    $("#zoom-valeur").textContent = Math.round(zoom * 100) + " %";
  }

  let minuteurSaisie;
  $("#code").addEventListener("input", (e) => {
    courant().code = e.target.value;
    clearTimeout(minuteurSaisie);
    minuteurSaisie = setTimeout(() => { rendreApercu(); sauver(); afficherListe(); }, 350);
  });
  $("#code").addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const t = e.target, debut = t.selectionStart;
      t.setRangeText("  ", debut, t.selectionEnd, "end");
      t.dispatchEvent(new Event("input"));
    }
  });
  $("#titre-diagramme").addEventListener("input", (e) => {
    courant().titre = e.target.value || "Sans titre";
    sauver();
    afficherListe();
  });
  $("#notes").addEventListener("input", (e) => { courant().notes = e.target.value; sauver(); });

  $$("[data-zoom]").forEach((b) => b.addEventListener("click", () => {
    const a = b.dataset.zoom;
    if (a === "ajuster") zoomAuto = true;
    else { zoomAuto = false; zoom = Math.max(0.2, Math.min(4, zoom * (a === "+" ? 1.2 : 1 / 1.2))); }
    appliquerZoom();
  }));
  window.addEventListener("resize", () => { if (zoomAuto) appliquerZoom(); });

  $("#btn-copier").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(courant().code); toast("Code copié"); }
    catch (e) { $("#code").select(); toast("Sélectionné : Ctrl+C pour copier"); }
  });
  $("#btn-reinit").addEventListener("click", () => {
    const d = courant(), def = defautParId[d.id];
    if (!def || !confirm(`Remettre "${def.titre}" dans sa version de départ ? Vos modifications seront perdues.`)) return;
    Object.assign(d, { code: def.code, titre: def.titre, notes: def.notes, base: empreinte(def) });
    selectionner(d.id);
    toast("Diagramme réinitialisé");
  });
  $("#btn-supprimer").addEventListener("click", () => {
    const d = courant();
    if (!d.perso || !confirm(`Supprimer "${d.titre}" ?`)) return;
    diagrammes = diagrammes.filter((x) => x !== d);
    selectionner(diagrammes[0].id);
  });

  const MODELES = {
    "Classes": "classDiagram\n  class MaClasse {\n    -attribut : int\n    +methode() bool\n  }\n  class Fille\n  MaClasse <|-- Fille\n",
    "Séquence": "sequenceDiagram\n  actor J as Joueur\n  participant A\n  J->>A: message()\n  A-->>J: réponse\n",
    "États": "stateDiagram-v2\n  [*] --> Etat1\n  Etat1 --> Etat2 : évènement\n  Etat2 --> [*]\n",
    "Flowchart / cas d'utilisation": "flowchart LR\n  acteur([\"Acteur\"])\n  subgraph sys[\"Système\"]\n    uc1([Cas d'utilisation])\n  end\n  acteur --- uc1\n",
  };
  $("#btn-nouveau").addEventListener("click", () => {
    const noms = Object.keys(MODELES);
    const choix = prompt("Type de diagramme ?\n" + noms.map((n, i) => `${i + 1}. ${n}`).join("\n"), "1");
    const modele = noms[parseInt(choix, 10) - 1];
    if (!modele) return;
    const d = {
      id: "perso-" + Date.now().toString(36),
      titre: "Nouveau diagramme - " + modele,
      groupe: "Mes diagrammes",
      description: "",
      notes: "",
      code: MODELES[modele],
      perso: true,
    };
    diagrammes.push(d);
    selectionner(d.id);
  });

  function svgCourantTexte() {
    const svg = $("svg", apercu);
    if (!svg) return null;
    const clone = svg.cloneNode(true);
    const { l, h } = tailleNaturelle(svg);
    clone.setAttribute("width", l);
    clone.setAttribute("height", h);
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    return { texte: new XMLSerializer().serializeToString(clone), l, h };
  }
  $("#btn-svg").addEventListener("click", () => {
    const s = svgCourantTexte();
    if (!s) return toast("Rien à exporter");
    telecharger(nomFichier(courant().titre) + ".svg", s.texte, "image/svg+xml");
  });
  $("#btn-png").addEventListener("click", () => {
    const s = svgCourantTexte();
    if (!s) return toast("Rien à exporter");
    const echelle = 2;
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = s.l * echelle;
      c.height = s.h * echelle;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(img, 0, 0, c.width, c.height);
      try {
        c.toBlob((b) => b ? telecharger(nomFichier(courant().titre) + ".png", b) : toast("Export PNG impossible, utilisez SVG"), "image/png");
      } catch (e) {
        toast("Export PNG bloqué par le navigateur, utilisez SVG");
      }
    };
    img.onerror = () => toast("Export PNG impossible, utilisez SVG");
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s.texte);
  });

  $("#btn-exporter-projet").addEventListener("click", () => {
    const donnees = {
      version: 1,
      exporte: new Date().toISOString(),
      diagrammes: diagrammes.map(({ id, titre, groupe, description, notes, code, base }) =>
        ({ id, titre, groupe, description, notes, code, base })),
      dossier: Dossier.modifications(),
    };
    telecharger("conception-backroom-sokoban.json", JSON.stringify(donnees, null, 2), "application/json");
  });
  $("#input-importer").addEventListener("change", async (e) => {
    const f = e.target.files[0];
    e.target.value = "";
    if (!f) return;
    try {
      const donnees = JSON.parse(await f.text());
      if (!Array.isArray(donnees.diagrammes)) throw new Error("format");
      if (!confirm("Remplacer les diagrammes et le dossier actuels par ceux du fichier ?")) return;
      charger(donnees);
      selectionner(courantId);
      if (donnees.dossier) Dossier.importer(donnees.dossier);
      toast("Projet importé");
    } catch (err) {
      toast("Fichier invalide");
    }
  });

  // Vue "Dossier" : les 50 questions de conception
  const Dossier = (function () {
    const CLE = "backroom-sokoban-dossier-v1";
    const defauts = window.DOSSIER_DEFAUT;
    const sections = window.DOSSIER_SECTIONS;
    const defParN = Object.fromEntries(defauts.map((q) => [q.n, q]));
    const LIBELLES = { decide: "Décidé", propose: "Proposé", "a-faire": "À compléter" };
    const STATUTS = Object.keys(LIBELLES);
    let modifs = {}; // { n: { reponse?, statut? } } : seulement ce qui diffère des valeurs de départ
    let filtre = "tous";

    function lire() {
      try { modifs = JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { modifs = {}; }
    }
    function ecrire() {
      try { localStorage.setItem(CLE, JSON.stringify(modifs)); } catch (e) { /* navigation privée */ }
    }
    const questions = () => defauts.map((q) => ({ ...q, ...(modifs[q.n] || {}) }));
    const question = (n) => ({ ...defParN[n], ...(modifs[n] || {}) });

    function modifier(n, champ, valeur) {
      const m = { ...(modifs[n] || {}) };
      if (valeur === defParN[n][champ]) delete m[champ];
      else m[champ] = valeur;
      if (Object.keys(m).length) modifs[n] = m;
      else delete modifs[n];
      ecrire();
    }

    function stats(liste) {
      const s = { decide: 0, propose: 0, "a-faire": 0, total: liste.length };
      liste.forEach((q) => { s[q.statut]++; });
      return s;
    }

    function barre(s) {
      const pct = (k) => (s.total ? (s[k] / s.total) * 100 : 0);
      return `<div class="barre-statuts" title="${s.decide} décidées - ${s.propose} proposées - ${s["a-faire"]} à compléter">
        <i class="st-decide" style="width:${pct("decide")}%"></i><i class="st-propose" style="width:${pct("propose")}%"></i><i class="st-a-faire" style="width:${pct("a-faire")}%"></i></div>`;
    }

    function echapper(t) {
      return String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    }

    function afficherNav() {
      const toutes = questions();
      const s = stats(toutes);
      $("#dossier-global").innerHTML = `
        <div class="dossier-chiffres">
          <span><b class="c-decide">${s.decide}</b> décidées</span>
          <span><b class="c-propose">${s.propose}</b> proposées</span>
          <span><b class="c-a-faire">${s["a-faire"]}</b> à compléter</span>
        </div>${barre(s)}`;
      $("#dossier-sections").innerHTML = sections.map((sec) => {
        const ss = stats(toutes.filter((q) => q.section === sec.id));
        return `<a class="lien-section" href="#section-${sec.id}"><span>${sec.id}. ${sec.titre}</span>${barre(ss)}</a>`;
      }).join("");
      $$("#dossier-filtres button").forEach((b) => b.classList.toggle("actif", b.dataset.filtre === filtre));
    }

    function carte(q) {
      const liens = (q.liens || []).map((id) => {
        const d = diagrammes.find((x) => x.id === id);
        return `<button class="btn btn-mini" data-diagramme-lien="${id}">Voir : ${echapper(d ? d.titre : id)}</button>`;
      }).join("");
      const modifie = !!modifs[q.n];
      return `<article class="question" id="q${q.n}" data-n="${q.n}" data-statut="${q.statut}">
        <header>
          <span class="q-num">Q${q.n}</span>
          <h3>${echapper(q.question)}</h3>
        </header>
        <div class="q-statuts" role="radiogroup" aria-label="Statut de la question ${q.n}">
          ${STATUTS.map((st) => `<button class="q-statut st-${st}${q.statut === st ? " actif" : ""}" data-statut-choix="${st}" role="radio" aria-checked="${q.statut === st}">${LIBELLES[st]}</button>`).join("")}
          <span class="q-modifie"${modifie ? "" : " hidden"}>modifié - <button class="lien" data-retablir>rétablir</button></span>
        </div>
        <textarea class="q-reponse" spellcheck="true" aria-label="Réponse à la question ${q.n}">${echapper(q.reponse)}</textarea>
        ${q.niveau ? `<pre class="q-niveau">${echapper(q.niveau)}</pre>` : ""}
        ${liens ? `<div class="q-liens">${liens}</div>` : ""}
      </article>`;
    }

    function ajusterHauteur(t) {
      t.style.height = "auto";
      t.style.height = t.scrollHeight + 2 + "px";
    }

    function afficher() {
      afficherNav();
      const toutes = questions();
      $("#dossier-contenu").innerHTML = sections.map((sec) => {
        const qs = toutes.filter((q) => q.section === sec.id && (filtre === "tous" || q.statut === filtre));
        if (!qs.length) return "";
        return `<section class="dossier-section" id="section-${sec.id}"><h2>${sec.id}. ${sec.titre}</h2>${qs.map(carte).join("")}</section>`;
      }).join("") || `<p class="aide">Aucune question avec ce statut.</p>`;
      ajusterTout();
    }

    function ajusterTout() {
      requestAnimationFrame(() => $$(".q-reponse").forEach(ajusterHauteur));
    }
    // La police web arrive après le premier rendu : on recalcule les hauteurs ensuite.
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajusterTout);
    window.addEventListener("resize", ajusterTout);

    function rafraichirCarte(n) {
      const ancienne = $(`#q${n}`);
      if (!ancienne) return;
      ancienne.outerHTML = carte(question(n));
      ajusterHauteur($(`#q${n} .q-reponse`));
      afficherNav();
    }

    const contenu = $("#dossier-contenu");
    contenu.addEventListener("input", (e) => {
      if (!e.target.classList.contains("q-reponse")) return;
      const art = e.target.closest(".question");
      const n = +art.dataset.n;
      modifier(n, "reponse", e.target.value);
      ajusterHauteur(e.target);
      $(".q-modifie", art).hidden = !modifs[n];
    });
    contenu.addEventListener("click", (e) => {
      const art = e.target.closest(".question");
      if (!art) return;
      const n = +art.dataset.n;
      const choix = e.target.closest("[data-statut-choix]");
      if (choix) {
        modifier(n, "statut", choix.dataset.statutChoix);
        if (filtre !== "tous" && filtre !== choix.dataset.statutChoix) afficher();
        else rafraichirCarte(n);
        return;
      }
      if (e.target.closest("[data-retablir]")) {
        if (!confirm(`Remettre la réponse de départ pour la question ${n} ?`)) return;
        delete modifs[n];
        ecrire();
        rafraichirCarte(n);
        return;
      }
      const lien = e.target.closest("[data-diagramme-lien]");
      if (lien) {
        ouvrirVue("diagrammes");
        selectionner(lien.dataset.diagrammeLien);
      }
    });
    $("#dossier-filtres").addEventListener("click", (e) => {
      const b = e.target.closest("[data-filtre]");
      if (!b) return;
      filtre = b.dataset.filtre;
      afficher();
    });

    function markdown() {
      const titres = Object.fromEntries(diagrammes.map((d) => [d.id, `"${d.titre}"`]));
      return window.dossierEnMarkdown(questions(), sections, titres);
    }
    $("#btn-dossier-md").addEventListener("click", () =>
      telecharger("dossier-conception.md", markdown(), "text/markdown"));

    lire();
    return {
      afficher,
      ajusterTout,
      questions,
      question,
      sections,
      stats,
      barre,
      LIBELLES,
      modifications: () => modifs,
      importer(m) { modifs = m || {}; ecrire(); afficher(); },
    };
  })();

  // Vue "Écrans" : maquettes numériques (ecrans.js)
  let ecranCourant = window.ECRANS[0].id;
  function afficherListeEcrans() {
    $("#liste-ecrans").innerHTML = window.ECRANS.map((e) =>
      `<button class="item-diagramme${e.id === ecranCourant ? " actif" : ""}" data-ecran-id="${e.id}">${e.titre}</button>`).join("");
  }
  function afficherEcran(id) {
    ecranCourant = id;
    const def = window.ECRANS.find((e) => e.id === id);
    $("#ecran-titre").textContent = def.titre;
    $("#ecran-note").textContent = def.note || "";
    window.construireEcran($("#ecran-vue"), id, { noms: $("#chk-noms").checked });
    $("#ecran-controles").innerHTML = window.controlesEcran(id).map((c) =>
      `<tr><td>${c.nom}</td><td>${c.type}</td><td>${c.gestionnaire}</td></tr>`).join("") ||
      `<tr><td colspan="3">Aucun contrôle</td></tr>`;
    afficherListeEcrans();
  }
  $("#liste-ecrans").addEventListener("click", (e) => {
    const b = e.target.closest("[data-ecran-id]");
    if (b) afficherEcran(b.dataset.ecranId);
  });
  $("#chk-noms").addEventListener("change", () => afficherEcran(ecranCourant));

  // Vue "Sprites"
  function afficherGalerie() {
    const avecFond = $("#chk-apercu").checked;
    const galerie = $("#galerie");
    galerie.innerHTML = "";
    const parCategorie = {};
    Object.entries(Pixel.DATA.sprites).forEach(([nom, s]) => {
      (parCategorie[s.categorie] = parCategorie[s.categorie] || []).push(nom);
    });
    Object.entries(parCategorie).forEach(([cat, noms]) => {
      const bloc = document.createElement("div");
      bloc.className = "categorie";
      bloc.innerHTML = `<h3>${cat}</h3><div class="grille-sprites"></div>`;
      const grille = $(".grille-sprites", bloc);
      noms.forEach((nom) => {
        const carte = document.createElement("div");
        carte.className = "carte-sprite";
        const c = Pixel.spriteAgrandi(nom, 6, avecFond);
        carte.appendChild(c);
        carte.insertAdjacentHTML("beforeend",
          `<div class="nom">${nom}</div><div class="label">${Pixel.DATA.sprites[nom].label}</div>
           <div class="dl"><button class="btn btn-mini" data-x="1">PNG 16</button><button class="btn btn-mini" data-x="4">x4</button><button class="btn btn-mini" data-x="8">x8</button></div>`);
        $$("[data-x]", carte).forEach((b) => b.addEventListener("click", () => {
          const x = +b.dataset.x;
          Pixel.spriteAgrandi(nom, x, false).toBlob((blob) => telecharger(`${nom}${x > 1 ? "_x" + x : ""}.png`, blob));
        }));
        grille.appendChild(carte);
      });
      galerie.appendChild(bloc);
    });
  }
  function afficherPalette() {
    const p = $("#palette");
    Object.entries(Pixel.DATA.palette).forEach(([ch, col]) => {
      if (!col) return;
      const el = document.createElement("span");
      el.className = "pastille-couleur";
      el.innerHTML = `<i style="background:${col}"></i>${ch} ${col}`;
      p.appendChild(el);
    });
  }
  $("#chk-apercu").addEventListener("change", afficherGalerie);

  // Onglets
  let maquettePrincipale = null;
  function ouvrirVue(nom) {
    $$(".onglet").forEach((o) => o.classList.toggle("actif", o.dataset.vue === nom));
    $$(".vue").forEach((v) => v.classList.toggle("actif", v.id === "vue-" + nom));
    if (nom === "maquette") {
      if (!maquettePrincipale) {
        maquettePrincipale = new Pixel.Maquette($("#maquette-zone"));
        $("#maquette-texte").textContent = Pixel.NIVEAU_DEMO.lignes.join("\n");
      }
      maquettePrincipale.racine.focus();
    }
    if (nom === "diagrammes") requestAnimationFrame(appliquerZoom);
    if (nom === "dossier") Dossier.ajusterTout();
    if (nom === "ecrans") afficherEcran(ecranCourant);
  }
  $$(".onglet").forEach((o) => o.addEventListener("click", () => ouvrirVue(o.dataset.vue)));

  // Présentation
  const pres = $("#presentation");
  const slideEl = $("#slide");
  let indexSlide = 0;
  const SLIDES = window.SLIDES;

  function ajusterScene() {
    const s = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
    $(".scene").style.transform = `scale(${s})`;
  }

  function lignesSprites(noms, avecLegende) {
    const ligne = document.createElement("div");
    ligne.className = "sprites-ligne";
    noms.forEach((nom) => {
      if (!Pixel.DATA.sprites[nom]) return;
      const fig = document.createElement("figure");
      fig.appendChild(Pixel.spriteAgrandi(nom, 6, true));
      if (avecLegende) {
        const cap = document.createElement("figcaption");
        const label = Pixel.DATA.sprites[nom].label;
        cap.textContent = avecLegende === "complete" ? label : label.replace(/ \(.*\)$/, "");
        fig.appendChild(cap);
      }
      ligne.appendChild(fig);
    });
    return ligne;
  }

  async function afficherSlide(i) {
    indexSlide = Math.max(0, Math.min(SLIDES.length - 1, i));
    const s = SLIDES[indexSlide];
    slideEl.className = "slide " + (s.classe || "");
    slideEl.innerHTML =
      (s.titre ? `<h2 class="slide-titre">${s.titre}</h2>` : "") +
      `<div class="slide-corps">${s.html}</div>` +
      (indexSlide > 0 ? `<div class="slide-marque">MONSOKOBAN - BACKROOM EDITION</div><div class="slide-num">${indexSlide + 1} / ${SLIDES.length}</div>` : "");
    $("#pres-num").textContent = `${indexSlide + 1} / ${SLIDES.length}`;
    $("#pres-barre").style.width = ((indexSlide + 1) / SLIDES.length) * 100 + "%";

    $$("[data-sprites]", slideEl).forEach((el) => {
      const legende = el.classList.contains("frise") ? false : el.classList.contains("galerie-slide") ? "complete" : true;
      el.appendChild(lignesSprites(el.dataset.sprites.split(","), legende));
    });
    $$("[data-maquette]", slideEl).forEach((el) => new Pixel.Maquette(el));
    $$("[data-niveau-texte]", slideEl).forEach((el) => { el.textContent = Pixel.NIVEAU_DEMO.lignes.join("\n"); });

    // Données du dossier (onglet Dossier) : toujours la version à jour.
    const qs = Dossier.questions();
    $$("[data-avancement]", slideEl).forEach((el) => {
      const s = Dossier.stats(qs);
      el.className = "avancement";
      el.innerHTML = `<div class="avancement-total"><span><b>${s.decide + s.propose}</b> / ${s.total} questions traitées</span>
          <span class="legende"><i class="pastille-st st-decide"></i>${s.decide} décidées <i class="pastille-st st-propose"></i>${s.propose} proposées <i class="pastille-st st-a-faire"></i>${s["a-faire"]} à compléter</span></div>` +
        Dossier.sections.map((sec) => {
          const ss = Dossier.stats(qs.filter((q) => q.section === sec.id));
          return `<div class="avancement-ligne"><span>${sec.id}. ${sec.titre}</span>${Dossier.barre(ss)}<span class="nb">${ss.decide + ss.propose}/${ss.total}</span></div>`;
        }).join("");
    });
    $$("[data-questions]", slideEl).forEach((el) => {
      el.classList.add("questions-slide");
      el.innerHTML = el.dataset.questions.split(",").map((n) => {
        const q = Dossier.question(+n);
        if (!q.n) return "";
        const txt = document.createElement("div");
        txt.textContent = q.reponse;
        return `<div class="carte"><h3>Q${q.n} - ${Dossier.LIBELLES[q.statut]}</h3><div class="reponse">${txt.innerHTML}</div>` +
          (q.niveau ? `<pre>${q.niveau.replace(/</g, "&lt;")}</pre>` : "") + `</div>`;
      }).join("");
    });
    $$("[data-ecran]", slideEl).forEach((el) => {
      const def = window.ECRANS.find((e) => e.id === el.dataset.ecran);
      el.innerHTML = `<figure><div></div>${el.dataset.legende === "non" ? "" : `<figcaption>${def ? def.titre : el.dataset.ecran}</figcaption>`}</figure>`;
      window.construireEcran(el.querySelector("figure > div"), el.dataset.ecran, { noms: el.dataset.noms === "oui" });
    });
    $$("[data-a-faire]", slideEl).forEach((el) => {
      const restantes = qs.filter((q) => q.statut === "a-faire");
      el.innerHTML = restantes.length
        ? `<ul>${restantes.map((q) => `<li><b>Q${q.n}</b> ${q.question.replace(/</g, "&lt;")}</li>`).join("")}</ul>`
        : "<p>Toutes les questions ont une réponse.</p>";
    });

    const numero = indexSlide;
    for (const el of $$("[data-diagramme]", slideEl)) {
      const d = diagrammes.find((x) => x.id === el.dataset.diagramme);
      el.className = "diag-cadre";
      if (!d) { el.innerHTML = `<div class="diag-erreur">Diagramme "${el.dataset.diagramme}" introuvable</div>`; continue; }
      try {
        const svg = await rendreMermaid(d.code);
        if (numero !== indexSlide) return;
        el.innerHTML = svg;
        const svgEl = $("svg", el);
        svgEl.removeAttribute("style");
        svgEl.removeAttribute("width");
        svgEl.removeAttribute("height");
        el.addEventListener("click", () => ouvrirZoom(svg));
      } catch (e) {
        el.innerHTML = `<div class="diag-erreur">Erreur dans "${d.titre}" :\n${messageErreur(e)}</div>`;
      }
    }
  }

  function ouvrirZoom(svgTexte) {
    const z = $("#zoom");
    z.innerHTML = `<div class="papier">${svgTexte}</div>`;
    const svg = $("svg", z);
    const { l, h } = tailleNaturelle(svg);
    const e = Math.max(1, Math.min((window.innerWidth - 100) / l, (window.innerHeight - 100) / h) * 1.0);
    svg.removeAttribute("style");
    svg.setAttribute("width", l * e);
    svg.setAttribute("height", h * e);
    z.hidden = false;
  }
  $("#zoom").addEventListener("click", () => { $("#zoom").hidden = true; });

  function ouvrirPresentation() {
    pres.hidden = false;
    ajusterScene();
    afficherSlide(indexSlide);
  }
  function fermerPresentation() {
    pres.hidden = true;
    $("#zoom").hidden = true;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  }
  function pleinEcran() {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else pres.requestFullscreen && pres.requestFullscreen().catch(() => {});
  }
  $("#btn-presenter").addEventListener("click", ouvrirPresentation);
  $("#pres-prec").addEventListener("click", () => afficherSlide(indexSlide - 1));
  $("#pres-suiv").addEventListener("click", () => afficherSlide(indexSlide + 1));
  $("#pres-plein").addEventListener("click", pleinEcran);
  $("#pres-fermer").addEventListener("click", fermerPresentation);
  window.addEventListener("resize", ajusterScene);

  document.addEventListener("keydown", (e) => {
    const cible = e.target;
    const dansChamp = cible.matches && cible.matches("input, textarea");
    if (pres.hidden) {
      if (!dansChamp && e.key.toLowerCase() === "p" && !e.ctrlKey && !e.metaKey && !cible.closest(".maquette")) {
        ouvrirPresentation();
      }
      return;
    }
    if (e.key === "Escape") {
      if (!$("#zoom").hidden) { $("#zoom").hidden = true; return; }
      if (cible.closest && cible.closest(".maquette")) { cible.blur(); return; }
      if (!document.fullscreenElement) fermerPresentation();
      return;
    }
    if (!$("#zoom").hidden) return;
    const suivant = ["ArrowRight", "PageDown", " ", "Enter"];
    const precedent = ["ArrowLeft", "PageUp", "Backspace"];
    if (suivant.includes(e.key)) { e.preventDefault(); afficherSlide(indexSlide + 1); }
    else if (precedent.includes(e.key)) { e.preventDefault(); afficherSlide(indexSlide - 1); }
    else if (e.key === "Home") afficherSlide(0);
    else if (e.key === "End") afficherSlide(SLIDES.length - 1);
    else if (e.key.toLowerCase() === "f") pleinEcran();
  });

  // Démarrage
  (function initialiser() {
    const logo = $("#logo-sprite").getContext("2d");
    logo.drawImage(Pixel.sprite("caisse"), 0, 0);
    // motif papier peint (lignes 0 à 9 du mur = motif qui se répète sans couture)
    const motif = document.createElement("canvas");
    motif.width = 64;
    motif.height = 40;
    const m = motif.getContext("2d");
    m.imageSmoothingEnabled = false;
    m.drawImage(Pixel.sprite("mur"), 0, 0, 16, 10, 0, 0, 64, 40);
    document.documentElement.style.setProperty("--papier-peint", `url(${motif.toDataURL()})`);

    charger(lireStockage());
    afficherPalette();
    afficherGalerie();
    selectionner(courantId);
    Dossier.afficher();

    const params = new URLSearchParams(location.search);
    if (params.has("diagramme") && defautParId[params.get("diagramme")]) {
      ouvrirVue("diagrammes");
      selectionner(params.get("diagramme"));
    }
    if (params.has("vue")) ouvrirVue(params.get("vue"));
    if (params.has("ecran")) {
      if (params.has("seul")) {
        // page réduite à un seul écran, à 960 x 540 (captures pour les documents)
        const cadre = document.createElement("div");
        cadre.id = "export-ecran";
        document.body.appendChild(cadre);
        document.body.classList.add("mode-seul");
        window.construireEcran(cadre, params.get("ecran"), { noms: params.has("noms") });
      } else {
        ecranCourant = params.get("ecran");
        ouvrirVue("ecrans");
      }
    }
    if (params.has("slide")) { indexSlide = (+params.get("slide") || 1) - 1; ouvrirPresentation(); }
  })();
})();
