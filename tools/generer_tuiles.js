// Génère les tuiles de mur orientées (selon les murs voisins) et les variantes
// de sol dans assets/sprites/sprites.js.
// Usage (depuis la racine du projet) : node tools/generer_tuiles.js
// Puis : python tools/export_sprites.py
"use strict";
const fs = require("fs");
const path = require("path");

const SOURCE = path.join(__dirname, "..", "assets", "sprites", "sprites.js");
const texte = fs.readFileSync(SOURCE, "utf8");
const DATA = JSON.parse(texte.slice(texte.indexOf("{"), texte.lastIndexOf("}") + 1));
const S = DATA.sprites;
const T = 16;

// Générateur pseudo-aléatoire reproductible
function rng(graine) {
  let x = graine >>> 0;
  return () => {
    x ^= x << 13; x >>>= 0;
    x ^= x >>> 17;
    x ^= x << 5; x >>>= 0;
    return x / 4294967296;
  };
}
const vide = () => Array.from({ length: T }, () => Array(T).fill("."));
const pleine = (ch) => Array.from({ length: T }, () => Array(T).fill(ch));
const texteLignes = (g) => g.map((l) => l.join(""));

// Sol : moquette avec mouchetures placées au hasard
function sol(graine, taches) {
  const r = rng(graine), g = pleine("C");
  for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) {
    const v = r();
    if (v < 0.11) g[y][x] = "c";
    else if (v < 0.11 + taches) g[y][x] = "k";
  }
  return texteLignes(g);
}

// Dessus du mur (vu d'en haut) : texture commune à toutes les orientations
function dessus() {
  const r = rng(91), g = pleine("k");
  for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) {
    const v = r();
    if (v < 0.07) g[y][x] = "G";
    else if (v < 0.13) g[y][x] = "c";
  }
  return g;
}

// Face du mur (papier peint + plinthe), 10 lignes, reprise du sprite "mur"
const FACE = [...S.mur.rows.slice(4, 10), ...S.mur.rows.slice(12, 16)];
const HAUT_FACE = T - FACE.length; // le dessus occupe les 6 premières lignes

// Mur selon ses voisins : n, e, s, o = true si la case voisine est un mur
function mur(n, e, s, o) {
  const g = dessus();
  const basDessus = s ? T : HAUT_FACE;
  if (!s) {
    for (let y = 0; y < FACE.length; y++) g[HAUT_FACE + y] = [...FACE[y]];
    for (let x = 0; x < T; x++) g[HAUT_FACE - 1][x] = "w"; // arête éclairée
    for (let y = HAUT_FACE; y < T - 1; y++) {
      if (!o) g[y][0] = "k";
      if (!e) g[y][T - 1] = "k";
    }
  }
  // contour sombre du dessus côté vide
  for (let x = 0; x < T; x++) if (!n) g[0][x] = "D";
  for (let y = 0; y < basDessus; y++) {
    if (!o) g[y][0] = "D";
    if (!e) g[y][T - 1] = "D";
  }
  return texteLignes(g);
}

// Coin intérieur : 2 murs voisins orthogonaux mais pas le mur en diagonale
function coin(haut, gauche) {
  const g = vide();
  const y = haut ? 0 : T - 1, x = gauche ? 0 : T - 1;
  g[y][x] = "D";
  return texteLignes(g);
}

// Décors posés sur la face du mur (lignes 6 à 15)
function deco(motif) {
  const g = vide();
  motif.forEach(([y, x, ch]) => { g[y][x] = ch; });
  return texteLignes(g);
}
const tache = [];
[[7, 9], [7, 10], [8, 8], [8, 9], [8, 10], [8, 11], [9, 9], [9, 10], [10, 10], [11, 10]]
  .forEach(([y, x]) => tache.push([y, x, "C"]));
tache.push([9, 11, "c"], [12, 10, "c"]);
const fissure = [[6, 4], [7, 4], [8, 5], [9, 5], [9, 6], [10, 6], [11, 7]].map(([y, x]) => [y, x, "k"]);
const prise = [];
for (let y = 9; y <= 11; y++) for (let x = 11; x <= 13; x++) prise.push([y, x, "W"]);
prise.push([10, 11, "D"], [10, 13, "D"], [9, 11, "w"]);
const dechire = [];
[[7, 2], [7, 3], [8, 1], [8, 2], [8, 3], [9, 2]].forEach(([y, x]) => dechire.push([y, x, "C"]));
dechire.push([9, 3, "k"], [10, 2, "k"]);

// Ombre portée par un mur sur la case en dessous
function ombre() {
  const g = vide();
  for (let x = 0; x < T; x++) { g[0][x] = "z"; g[1][x] = "z"; }
  return texteLignes(g);
}

// Ajout (ou remplacement) des sprites
const ajout = {};
const cat = "Murs selon les voisins";
for (let m = 0; m < 16; m++) {
  const n = !!(m & 8), e = !!(m & 4), s = !!(m & 2), o = !!(m & 1);
  const nom = "mur_" + [n, e, s, o].map((b) => (b ? 1 : 0)).join("");
  const voisins = [n && "haut", e && "droite", s && "bas", o && "gauche"].filter(Boolean);
  ajout[nom] = {
    label: "Mur, voisins : " + (voisins.length ? voisins.join(", ") : "aucun"),
    categorie: cat, rows: mur(n, e, s, o)
  };
}
ajout.mur_coin_no = { label: "Coin intérieur haut gauche", categorie: cat, apercu: "mur_1111", rows: coin(true, true) };
ajout.mur_coin_ne = { label: "Coin intérieur haut droit", categorie: cat, apercu: "mur_1111", rows: coin(true, false) };
ajout.mur_coin_so = { label: "Coin intérieur bas gauche", categorie: cat, apercu: "mur_1111", rows: coin(false, true) };
ajout.mur_coin_se = { label: "Coin intérieur bas droit", categorie: cat, apercu: "mur_1111", rows: coin(false, false) };
const catDeco = "Variantes (anti-répétition)";
ajout.mur_deco_tache = { label: "Décor mur : tache d'humidité", categorie: catDeco, apercu: "mur_0000", rows: deco(tache) };
ajout.mur_deco_fissure = { label: "Décor mur : fissure", categorie: catDeco, apercu: "mur_0000", rows: deco(fissure) };
ajout.mur_deco_prise = { label: "Décor mur : prise électrique", categorie: catDeco, apercu: "mur_0000", rows: deco(prise) };
ajout.mur_deco_dechire = { label: "Décor mur : papier déchiré", categorie: catDeco, apercu: "mur_0000", rows: deco(dechire) };
ajout.ombre_mur = { label: "Ombre au pied d'un mur", categorie: catDeco, apercu: "sol", rows: ombre() };
ajout.sol_2 = { label: "Sol, variante 2", categorie: catDeco, rows: sol(7, 0) };
ajout.sol_3 = { label: "Sol, variante 3", categorie: catDeco, rows: sol(23, 0.012) };
ajout.sol_4 = { label: "Sol, variante 4 (usé)", categorie: catDeco, rows: sol(57, 0.03) };
ajout.sol_m = { label: "Sol, miroir", categorie: catDeco, mirror: "sol" };
ajout.sol_2_m = { label: "Sol, variante 2 miroir", categorie: catDeco, mirror: "sol_2" };
ajout.sol_3_m = { label: "Sol, variante 3 miroir", categorie: catDeco, mirror: "sol_3" };

// Les nouveaux sprites sont placés juste après "mur"
const sortie = {};
for (const [k, v] of Object.entries(S)) {
  if (ajout[k]) continue;
  sortie[k] = v;
  if (k === "mur") Object.assign(sortie, ajout);
}
DATA.sprites = sortie;

// Écriture au même format (une ligne de pixels par ligne de texte)
function ecrireSprite(nom, s) {
  const tete = Object.entries(s).filter(([k]) => k !== "rows" && k !== "recolor")
    .map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(", ");
  let out = `    ${JSON.stringify(nom)}: {\n      ${tete}`;
  if (s.recolor) out += `,\n      "recolor": ${JSON.stringify(s.recolor)}`;
  if (s.rows) out += `,\n      "rows": [\n${s.rows.map((r) => `        ${JSON.stringify(r)}`).join(",\n")}\n      ]`;
  return out + "\n    }";
}
const palette = JSON.stringify(DATA.palette, null, 2).replace(/\n/g, "\n  ");
const reste = Object.entries(DATA).filter(([k]) => !["taille", "palette", "sprites"].includes(k))
  .map(([k, v]) => `,\n  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join("");
const fichier = `window.SPRITES = {\n  "taille": ${DATA.taille},\n  "palette": ${palette},\n  "sprites": {\n` +
  Object.entries(DATA.sprites).map(([k, v]) => ecrireSprite(k, v)).join(",\n") + `\n  }${reste}\n};\n`;
fs.writeFileSync(SOURCE, fichier);
console.log(Object.keys(ajout).length + " sprites ajoutés, total " + Object.keys(DATA.sprites).length);
