window.SPRITES = {
  "taille": 16,
  "palette": {
    ".": null,
    "Y": "#c9b458", "y": "#b09a44", "w": "#dccb7c",
    "C": "#a8955a", "c": "#968449", "k": "#7a6a3a",
    "K": "#141210", "D": "#2b2721", "G": "#4a443a",
    "B": "#9a6b3a", "n": "#6e4a26", "t": "#c9a46a",
    "O": "#e0a020",
    "g": "#5fbf4a", "L": "#a6f07a",
    "e": "#1f9a4a", "W": "#f2f0e2", "l": "#fff6c8",
    "d": "#6b4a2a", "q": "#c9a23a",
    "s": "#e0b48a", "h": "#3b2a1e", "u": "#3a5a8a", "v": "#24406a", "j": "#2f3f5f",
    "m": "#5a1f2a", "M": "#8a2f3a", "R": "#c0182a",
    "z": "#000000a8"
  },
  "sprites": {
    "sol": {
      "label": "Sol (moquette humide)", "categorie": "Cases",
      "rows": [
        "CCcCCCCCcCCCCCcC",
        "CCCCCcCCCCCcCCCC",
        "cCCCCCCCCCCCCCCC",
        "CCCCcCCCCcCCCCcC",
        "CCCCCCCCCCCCCCCC",
        "CcCCCCCcCCCCCCCC",
        "CCCCCCCCCCCcCCCc",
        "CCCcCCCCCCCCCCCC",
        "CCCCCCcCCCCCcCCC",
        "cCCCCCCCCCCCCCCC",
        "CCCCCCCCcCCCCCCC",
        "CCcCCCCCCCCCCcCC",
        "CCCCCcCCCCCCCCCC",
        "CCCCCCCCCCcCCCCC",
        "CcCCCCCCCCCCCCcC",
        "CCCCCCCcCCCCCCCC"
      ]
    },
    "sol_tache": {
      "label": "Sol taché (variante)", "categorie": "Cases", "base": "sol",
      "rows": [
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "....kk..........",
        "...kkkk.........",
        "...kkkkk........",
        "....kkk.........",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................"
      ]
    },
    "mur": {
      "label": "Mur (papier peint jaune)", "categorie": "Cases",
      "rows": [
        "YYYwYYYYYYYwYYYY",
        "YYwYwYYYYYwYwYYY",
        "YwYYYwYYYwYYYwYY",
        "YYwYwYYYYYwYwYYY",
        "YYYwYYYYYYYwYYYY",
        "YYYYYYYwYYYYYYYw",
        "wYYYYYwYwYYYYYwY",
        "YwYYYwYYYwYYYwYY",
        "wYYYYYwYwyyYYYwY",
        "YYYYYYYwYyyYYYYw",
        "YYYwYYYYYyyyYYYY",
        "YYwYwYYYYyyYwYYY",
        "yyyyyyyyyyyyyyyy",
        "nnnnnnnnnnnnnnnn",
        "nnnnnnnnnnnnnnnn",
        "DDDDDDDDDDDDDDDD"
      ]
    },
    "cible": {
      "label": "Cible (marquage au sol)", "categorie": "Cases", "base": "sol",
      "rows": [
        "................",
        "................",
        "..OOKKOOKKOOKK..",
        "..K..........O..",
        "..K..........O..",
        "..O..........K..",
        "..O..........K..",
        "..K....OO....O..",
        "..K....OO....O..",
        "..O..........K..",
        "..O..........K..",
        "..K..........O..",
        "..K..........O..",
        "..OOKKOOKKOOKK..",
        "................",
        "................"
      ]
    },
    "trou": {
      "label": "Trou (bloque le passage)", "categorie": "Cases", "base": "sol",
      "rows": [
        "................",
        "................",
        ".....kkkkk......",
        "...kkDDDDDkk....",
        "..kDDDDDDDDDk...",
        "..kDKKKKKKKKDk..",
        ".kKKKKKKKKKKKk..",
        ".kKKKKKKKKKKKKk.",
        ".kKKKKKKKKKKKKk.",
        ".kKKKKKKKKKKKk..",
        "..kKKKKKKKKKKk..",
        "..kKKKKKKKKKk...",
        "...kkKKKKKKk....",
        ".....kkkkkk.....",
        "................",
        "................"
      ]
    },
    "trou_bouche": {
      "label": "Trou bouché par une caisse", "categorie": "Cases", "base": "trou",
      "rows": [
        "................",
        "................",
        "................",
        "................",
        "................",
        "....nnnnnnnn....",
        "....nBBttBBn....",
        "....nBBttBBn....",
        "....nBBBBBBn....",
        "....nBBBBBBn....",
        "....nnnnnnnn....",
        "................",
        "................",
        "................",
        "................",
        "................"
      ]
    },
    "sortie": {
      "label": "Sortie fermée", "categorie": "Cases", "base": "mur",
      "rows": [
        "...GGGGGGGGGG...",
        "...GeeeeeeeeG...",
        "...GeWWeWeWeG...",
        "...GeeeeeeeeG...",
        "...GGGGGGGGGG...",
        "..DDDDDDDDDDDD..",
        "..DddddddddddD..",
        "..DdnnnddnnndD..",
        "..DdnddddddndD..",
        "..DdnnnddnnndD..",
        "..DddddddddqdD..",
        "..DdnnnddnnndD..",
        "..DdnddddddndD..",
        "..DdnddddddndD..",
        "..DdnnnddnnndD..",
        "..DddddddddddD.."
      ]
    },
    "sortie_ouverte": {
      "label": "Sortie ouverte", "categorie": "Cases",
      "from": "sortie", "recolor": { "d": "K", "n": "K", "q": "K", "D": "G" }
    },
    "caisse": {
      "label": "Caisse (carton moisi)", "categorie": "Objets mobiles", "apercu": "sol",
      "rows": [
        "................",
        ".nnnnnnnnnnnnnn.",
        ".nwBBBBttBBBBBn.",
        ".nBBBBBttBBBBBn.",
        ".nBBBBBttBBBnBn.",
        ".nBBBBBttBBBBBn.",
        ".nBBBBBttBBBBBn.",
        ".nBnBBBttBBBBBn.",
        ".nBBBBBttBBBBBn.",
        ".nBBBBBttBBkkBn.",
        ".nBBBBBttBkkkBn.",
        ".nBBBBBttBBkBBn.",
        ".nBBBBBttBBBBBn.",
        ".nnnnnnnnnnnnnn.",
        "..DDDDDDDDDDDD..",
        "................"
      ]
    },
    "caisse_ok": {
      "label": "Caisse sur une cible", "categorie": "Objets mobiles", "apercu": "cible",
      "from": "caisse", "recolor": { "t": "g", "D": "L" }
    },
    "perso_bas": {
      "label": "Personnage (face)", "categorie": "Personnage", "apercu": "sol",
      "rows": [
        "................",
        ".....hhhhhh.....",
        "....hhhhhhhh....",
        "....hssssssh....",
        "....sKssssKs....",
        "....ssssssss....",
        ".....ssssss.....",
        "....uuuuuuuu....",
        "...uuuuvvuuuu...",
        "...uuuuvvuuuu...",
        "...suuuvvuuus...",
        "....uuuuuuuu....",
        "....jjjjjjjj....",
        "....jjj..jjj....",
        "....jjj..jjj....",
        "....KKK..KKK...."
      ]
    },
    "perso_haut": {
      "label": "Personnage (dos)", "categorie": "Personnage", "apercu": "sol",
      "rows": [
        "................",
        ".....hhhhhh.....",
        "....hhhhhhhh....",
        "....hhhhhhhh....",
        "....hhhhhhhh....",
        "....hhhhhhhh....",
        ".....ssssss.....",
        "....uuuuuuuu....",
        "...uuuuuuuuuu...",
        "...uuuuuuuuuu...",
        "...suuuuuuuus...",
        "....uuuuuuuu....",
        "....jjjjjjjj....",
        "....jjj..jjj....",
        "....jjj..jjj....",
        "....KKK..KKK...."
      ]
    },
    "perso_gauche": {
      "label": "Personnage (gauche)", "categorie": "Personnage", "apercu": "sol",
      "rows": [
        "................",
        "......hhhhh.....",
        ".....hhhhhhh....",
        "....sshhhhhh....",
        "....sKsshhhh....",
        "....sssssshh....",
        ".....sssss......",
        ".....uuuuuu.....",
        "....uuuuuuuu....",
        "....uuuuuuuu....",
        "....suuuuuuu....",
        ".....uuuuuu.....",
        ".....jjjjjj.....",
        ".....jj..jj.....",
        "....jj....jj....",
        "....KK....KK...."
      ]
    },
    "perso_droite": {
      "label": "Personnage (droite)", "categorie": "Personnage", "apercu": "sol",
      "mirror": "perso_gauche"
    },
    "parasite": {
      "label": "Objet parasite", "categorie": "Entités", "apercu": "sol",
      "rows": [
        "................",
        "................",
        "................",
        "......mmmm......",
        "....mmMMMMmm....",
        "...mMMMMMMMMm...",
        "..mMMWWWWMMMMm..",
        "..mMWWRRWWMMMm..",
        ".mMMWWRRWWMMMMm.",
        ".mMMMWWWWMMMMMm.",
        ".mMMMMMMMMMMMMm.",
        "mMMmMMMMMMMmMMm.",
        "m.mm.mmMMmm.mm.m",
        "m..m..m..m..m..m",
        "...........m....",
        "................"
      ]
    },
    "monstre": {
      "label": "Entité (zones sombres)", "categorie": "Entités", "apercu": "sol",
      "rows": [
        "......DDDD......",
        ".....DKKKKD.....",
        ".....KWKKWK.....",
        ".....KKKKKK.....",
        ".....KKKKKK.....",
        "......KKKK......",
        "....KKKKKKKK....",
        "...KKKKKKKKKK...",
        "..KK.KKKKKK.KK..",
        "..K..KKKKKK..K..",
        ".KK..KKKKKK..KK.",
        ".K...KKKKKK...K.",
        "K....KK..KK....K",
        ".....KK..KK.....",
        ".....KK..KK.....",
        "....KKK..KKK...."
      ]
    },
    "eau_amande": {
      "label": "Bouteille (monnaie d'annulation)", "categorie": "Objets", "apercu": "sol",
      "rows": [
        "................",
        "......GGGG......",
        "......WWWW......",
        "......WWWW......",
        ".....WllllW.....",
        "....WllllllW....",
        "....WllllllW....",
        "....WllllllW....",
        "....WttttttW....",
        "....WtnnnntW....",
        "....WttttttW....",
        "....WllllllW....",
        "....WllllllW....",
        "....WllllllW....",
        ".....WWWWWW.....",
        "................"
      ]
    },
    "neon": {
      "label": "Néon (zone sûre)", "categorie": "Ambiance",
      "rows": [
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "..GGGGGGGGGGGG..",
        "..GllllllllllG..",
        "..GWWWWWWWWWWG..",
        "..GGGGGGGGGGGG..",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................"
      ]
    },
    "zone_sombre": {
      "label": "Calque zone sombre", "categorie": "Ambiance", "apercu": "sol",
      "rows": [
        "zzzzzzzzzzzzzzzz",
        "zzzzzzzzzzzzzzzz",
        "zzzzzzzzzzzzzzzz",
        "zzzzzzzzzzzzzzzz",
        "zzzzzzzzzzzzzzzz",
        "zzzzzzzzzzzzzzzz",
        "zzzzzzzzzzzzzzzz",
        "zzzzzzzzzzzzzzzz",
        "zzzzzzzzzzzzzzzz",
        "zzzzzzzzzzzzzzzz",
        "zzzzzzzzzzzzzzzz",
        "zzzzzzzzzzzzzzzz",
        "zzzzzzzzzzzzzzzz",
        "zzzzzzzzzzzzzzzz",
        "zzzzzzzzzzzzzzzz",
        "zzzzzzzzzzzzzzzz"
      ]
    }
  }
};
