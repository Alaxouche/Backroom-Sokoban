window.SPRITES = {
  "taille": 16,
  "palette": {
    ".": null,
    "Y": "#c9b458",
    "y": "#b09a44",
    "w": "#dccb7c",
    "C": "#a8955a",
    "c": "#968449",
    "k": "#7a6a3a",
    "K": "#141210",
    "D": "#2b2721",
    "G": "#4a443a",
    "B": "#9a6b3a",
    "n": "#6e4a26",
    "t": "#c9a46a",
    "O": "#e0a020",
    "g": "#5fbf4a",
    "L": "#a6f07a",
    "e": "#1f9a4a",
    "W": "#f2f0e2",
    "l": "#fff6c8",
    "d": "#6b4a2a",
    "q": "#c9a23a",
    "s": "#e0b48a",
    "h": "#3b2a1e",
    "u": "#3a5a8a",
    "v": "#24406a",
    "j": "#2f3f5f",
    "m": "#5a1f2a",
    "M": "#8a2f3a",
    "R": "#c0182a",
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
    "mur_0000": {
      "label": "Mur, voisins : aucun", "categorie": "Murs selon les voisins",
      "rows": [
        "DDDDDDDDDDDDDDDD",
        "DkkkkkkkkkkkkkcD",
        "DkkkkkkkkkkkkkkD",
        "DkkckkkkkkckkkcD",
        "DkkckkkkkkkkkkkD",
        "DwwwwwwwwwwwwwwD",
        "kYYwYYYYYYYwYYYk",
        "kYYYYYYwYYYYYYYk",
        "kYYYYYwYwYYYYYwk",
        "kwYYYwYYYwYYYwYk",
        "kYYYYYwYwyyYYYwk",
        "kYYYYYYwYyyYYYYk",
        "kyyyyyyyyyyyyyyk",
        "knnnnnnnnnnnnnnk",
        "knnnnnnnnnnnnnnk",
        "DDDDDDDDDDDDDDDD"
      ]
    },
    "mur_0001": {
      "label": "Mur, voisins : gauche", "categorie": "Murs selon les voisins",
      "rows": [
        "DDDDDDDDDDDDDDDD",
        "kkkkkkkkkkkkkkcD",
        "ckkkkkkkkkkkkkkD",
        "kkkckkkkkkckkkcD",
        "GkkckkkkkkkkkkkD",
        "wwwwwwwwwwwwwwwD",
        "YYYwYYYYYYYwYYYk",
        "YYYYYYYwYYYYYYYk",
        "wYYYYYwYwYYYYYwk",
        "YwYYYwYYYwYYYwYk",
        "wYYYYYwYwyyYYYwk",
        "YYYYYYYwYyyYYYYk",
        "yyyyyyyyyyyyyyyk",
        "nnnnnnnnnnnnnnnk",
        "nnnnnnnnnnnnnnnk",
        "DDDDDDDDDDDDDDDD"
      ]
    },
    "mur_0010": {
      "label": "Mur, voisins : bas", "categorie": "Murs selon les voisins",
      "rows": [
        "DDDDDDDDDDDDDDDD",
        "DkkkkkkkkkkkkkcD",
        "DkkkkkkkkkkkkkkD",
        "DkkckkkkkkckkkcD",
        "DkkckkkkkkkkkkkD",
        "DkkkkkkGkkkkkkcD",
        "DckkkkkkkkkkckkD",
        "DkkkkkGckkkkkkkD",
        "DkkkkGkkkkkkkkkD",
        "DckkkkkkkkGccckD",
        "DkkkkkckkkkkkkkD",
        "DkkGkkkkkkkkkkkD",
        "DkkkkkkkkkkkkkkD",
        "DkkkkkkkckkkkkcD",
        "DkkkkkkGkkkkkkkD",
        "DkkkkckkkkkkkkkD"
      ]
    },
    "mur_0011": {
      "label": "Mur, voisins : bas, gauche", "categorie": "Murs selon les voisins",
      "rows": [
        "DDDDDDDDDDDDDDDD",
        "kkkkkkkkkkkkkkcD",
        "ckkkkkkkkkkkkkkD",
        "kkkckkkkkkckkkcD",
        "GkkckkkkkkkkkkkD",
        "kkkkkkkGkkkkkkcD",
        "kckkkkkkkkkkckkD",
        "kkkkkkGckkkkkkkD",
        "kkkkkGkkkkkkkkkD",
        "cckkkkkkkkGccckD",
        "kkkkkkckkkkkkkkD",
        "kkkGkkkkkkkkkkkD",
        "kkkkkkkkkkkkkkkD",
        "kkkkkkkkckkkkkcD",
        "kkkkkkkGkkkkkkkD",
        "ckkkkckkkkkkkkkD"
      ]
    },
    "mur_0100": {
      "label": "Mur, voisins : droite", "categorie": "Murs selon les voisins",
      "rows": [
        "DDDDDDDDDDDDDDDD",
        "Dkkkkkkkkkkkkkck",
        "Dkkkkkkkkkkkkkkk",
        "Dkkckkkkkkckkkck",
        "Dkkckkkkkkkkkkkk",
        "Dwwwwwwwwwwwwwww",
        "kYYwYYYYYYYwYYYY",
        "kYYYYYYwYYYYYYYw",
        "kYYYYYwYwYYYYYwY",
        "kwYYYwYYYwYYYwYY",
        "kYYYYYwYwyyYYYwY",
        "kYYYYYYwYyyYYYYw",
        "kyyyyyyyyyyyyyyy",
        "knnnnnnnnnnnnnnn",
        "knnnnnnnnnnnnnnn",
        "DDDDDDDDDDDDDDDD"
      ]
    },
    "mur_0101": {
      "label": "Mur, voisins : droite, gauche", "categorie": "Murs selon les voisins",
      "rows": [
        "DDDDDDDDDDDDDDDD",
        "kkkkkkkkkkkkkkck",
        "ckkkkkkkkkkkkkkk",
        "kkkckkkkkkckkkck",
        "Gkkckkkkkkkkkkkk",
        "wwwwwwwwwwwwwwww",
        "YYYwYYYYYYYwYYYY",
        "YYYYYYYwYYYYYYYw",
        "wYYYYYwYwYYYYYwY",
        "YwYYYwYYYwYYYwYY",
        "wYYYYYwYwyyYYYwY",
        "YYYYYYYwYyyYYYYw",
        "yyyyyyyyyyyyyyyy",
        "nnnnnnnnnnnnnnnn",
        "nnnnnnnnnnnnnnnn",
        "DDDDDDDDDDDDDDDD"
      ]
    },
    "mur_0110": {
      "label": "Mur, voisins : droite, bas", "categorie": "Murs selon les voisins",
      "rows": [
        "DDDDDDDDDDDDDDDD",
        "Dkkkkkkkkkkkkkck",
        "Dkkkkkkkkkkkkkkk",
        "Dkkckkkkkkckkkck",
        "Dkkckkkkkkkkkkkk",
        "DkkkkkkGkkkkkkck",
        "Dckkkkkkkkkkckkk",
        "DkkkkkGckkkkkkkk",
        "DkkkkGkkkkkkkkkk",
        "DckkkkkkkkGccckk",
        "Dkkkkkckkkkkkkkk",
        "DkkGkkkkkkkkkkkk",
        "Dkkkkkkkkkkkkkkk",
        "Dkkkkkkkckkkkkck",
        "DkkkkkkGkkkkkkkk",
        "Dkkkkckkkkkkkkkk"
      ]
    },
    "mur_0111": {
      "label": "Mur, voisins : droite, bas, gauche", "categorie": "Murs selon les voisins",
      "rows": [
        "DDDDDDDDDDDDDDDD",
        "kkkkkkkkkkkkkkck",
        "ckkkkkkkkkkkkkkk",
        "kkkckkkkkkckkkck",
        "Gkkckkkkkkkkkkkk",
        "kkkkkkkGkkkkkkck",
        "kckkkkkkkkkkckkk",
        "kkkkkkGckkkkkkkk",
        "kkkkkGkkkkkkkkkk",
        "cckkkkkkkkGccckk",
        "kkkkkkckkkkkkkkk",
        "kkkGkkkkkkkkkkkk",
        "kkkkkkkkkkkkkkkk",
        "kkkkkkkkckkkkkck",
        "kkkkkkkGkkkkkkkk",
        "ckkkkckkkkkkkkkk"
      ]
    },
    "mur_1000": {
      "label": "Mur, voisins : haut", "categorie": "Murs selon les voisins",
      "rows": [
        "DkkkkkkkkkkGkkkD",
        "DkkkkkkkkkkkkkcD",
        "DkkkkkkkkkkkkkkD",
        "DkkckkkkkkckkkcD",
        "DkkckkkkkkkkkkkD",
        "DwwwwwwwwwwwwwwD",
        "kYYwYYYYYYYwYYYk",
        "kYYYYYYwYYYYYYYk",
        "kYYYYYwYwYYYYYwk",
        "kwYYYwYYYwYYYwYk",
        "kYYYYYwYwyyYYYwk",
        "kYYYYYYwYyyYYYYk",
        "kyyyyyyyyyyyyyyk",
        "knnnnnnnnnnnnnnk",
        "knnnnnnnnnnnnnnk",
        "DDDDDDDDDDDDDDDD"
      ]
    },
    "mur_1001": {
      "label": "Mur, voisins : haut, gauche", "categorie": "Murs selon les voisins",
      "rows": [
        "GkkkkkkkkkkGkkkD",
        "kkkkkkkkkkkkkkcD",
        "ckkkkkkkkkkkkkkD",
        "kkkckkkkkkckkkcD",
        "GkkckkkkkkkkkkkD",
        "wwwwwwwwwwwwwwwD",
        "YYYwYYYYYYYwYYYk",
        "YYYYYYYwYYYYYYYk",
        "wYYYYYwYwYYYYYwk",
        "YwYYYwYYYwYYYwYk",
        "wYYYYYwYwyyYYYwk",
        "YYYYYYYwYyyYYYYk",
        "yyyyyyyyyyyyyyyk",
        "nnnnnnnnnnnnnnnk",
        "nnnnnnnnnnnnnnnk",
        "DDDDDDDDDDDDDDDD"
      ]
    },
    "mur_1010": {
      "label": "Mur, voisins : haut, bas", "categorie": "Murs selon les voisins",
      "rows": [
        "DkkkkkkkkkkGkkkD",
        "DkkkkkkkkkkkkkcD",
        "DkkkkkkkkkkkkkkD",
        "DkkckkkkkkckkkcD",
        "DkkckkkkkkkkkkkD",
        "DkkkkkkGkkkkkkcD",
        "DckkkkkkkkkkckkD",
        "DkkkkkGckkkkkkkD",
        "DkkkkGkkkkkkkkkD",
        "DckkkkkkkkGccckD",
        "DkkkkkckkkkkkkkD",
        "DkkGkkkkkkkkkkkD",
        "DkkkkkkkkkkkkkkD",
        "DkkkkkkkckkkkkcD",
        "DkkkkkkGkkkkkkkD",
        "DkkkkckkkkkkkkkD"
      ]
    },
    "mur_1011": {
      "label": "Mur, voisins : haut, bas, gauche", "categorie": "Murs selon les voisins",
      "rows": [
        "GkkkkkkkkkkGkkkD",
        "kkkkkkkkkkkkkkcD",
        "ckkkkkkkkkkkkkkD",
        "kkkckkkkkkckkkcD",
        "GkkckkkkkkkkkkkD",
        "kkkkkkkGkkkkkkcD",
        "kckkkkkkkkkkckkD",
        "kkkkkkGckkkkkkkD",
        "kkkkkGkkkkkkkkkD",
        "cckkkkkkkkGccckD",
        "kkkkkkckkkkkkkkD",
        "kkkGkkkkkkkkkkkD",
        "kkkkkkkkkkkkkkkD",
        "kkkkkkkkckkkkkcD",
        "kkkkkkkGkkkkkkkD",
        "ckkkkckkkkkkkkkD"
      ]
    },
    "mur_1100": {
      "label": "Mur, voisins : haut, droite", "categorie": "Murs selon les voisins",
      "rows": [
        "DkkkkkkkkkkGkkkk",
        "Dkkkkkkkkkkkkkck",
        "Dkkkkkkkkkkkkkkk",
        "Dkkckkkkkkckkkck",
        "Dkkckkkkkkkkkkkk",
        "Dwwwwwwwwwwwwwww",
        "kYYwYYYYYYYwYYYY",
        "kYYYYYYwYYYYYYYw",
        "kYYYYYwYwYYYYYwY",
        "kwYYYwYYYwYYYwYY",
        "kYYYYYwYwyyYYYwY",
        "kYYYYYYwYyyYYYYw",
        "kyyyyyyyyyyyyyyy",
        "knnnnnnnnnnnnnnn",
        "knnnnnnnnnnnnnnn",
        "DDDDDDDDDDDDDDDD"
      ]
    },
    "mur_1101": {
      "label": "Mur, voisins : haut, droite, gauche", "categorie": "Murs selon les voisins",
      "rows": [
        "GkkkkkkkkkkGkkkk",
        "kkkkkkkkkkkkkkck",
        "ckkkkkkkkkkkkkkk",
        "kkkckkkkkkckkkck",
        "Gkkckkkkkkkkkkkk",
        "wwwwwwwwwwwwwwww",
        "YYYwYYYYYYYwYYYY",
        "YYYYYYYwYYYYYYYw",
        "wYYYYYwYwYYYYYwY",
        "YwYYYwYYYwYYYwYY",
        "wYYYYYwYwyyYYYwY",
        "YYYYYYYwYyyYYYYw",
        "yyyyyyyyyyyyyyyy",
        "nnnnnnnnnnnnnnnn",
        "nnnnnnnnnnnnnnnn",
        "DDDDDDDDDDDDDDDD"
      ]
    },
    "mur_1110": {
      "label": "Mur, voisins : haut, droite, bas", "categorie": "Murs selon les voisins",
      "rows": [
        "DkkkkkkkkkkGkkkk",
        "Dkkkkkkkkkkkkkck",
        "Dkkkkkkkkkkkkkkk",
        "Dkkckkkkkkckkkck",
        "Dkkckkkkkkkkkkkk",
        "DkkkkkkGkkkkkkck",
        "Dckkkkkkkkkkckkk",
        "DkkkkkGckkkkkkkk",
        "DkkkkGkkkkkkkkkk",
        "DckkkkkkkkGccckk",
        "Dkkkkkckkkkkkkkk",
        "DkkGkkkkkkkkkkkk",
        "Dkkkkkkkkkkkkkkk",
        "Dkkkkkkkckkkkkck",
        "DkkkkkkGkkkkkkkk",
        "Dkkkkckkkkkkkkkk"
      ]
    },
    "mur_1111": {
      "label": "Mur, voisins : haut, droite, bas, gauche", "categorie": "Murs selon les voisins",
      "rows": [
        "GkkkkkkkkkkGkkkk",
        "kkkkkkkkkkkkkkck",
        "ckkkkkkkkkkkkkkk",
        "kkkckkkkkkckkkck",
        "Gkkckkkkkkkkkkkk",
        "kkkkkkkGkkkkkkck",
        "kckkkkkkkkkkckkk",
        "kkkkkkGckkkkkkkk",
        "kkkkkGkkkkkkkkkk",
        "cckkkkkkkkGccckk",
        "kkkkkkckkkkkkkkk",
        "kkkGkkkkkkkkkkkk",
        "kkkkkkkkkkkkkkkk",
        "kkkkkkkkckkkkkck",
        "kkkkkkkGkkkkkkkk",
        "ckkkkckkkkkkkkkk"
      ]
    },
    "mur_coin_no": {
      "label": "Coin intérieur haut gauche", "categorie": "Murs selon les voisins", "apercu": "mur_1111",
      "rows": [
        "D...............",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................"
      ]
    },
    "mur_coin_ne": {
      "label": "Coin intérieur haut droit", "categorie": "Murs selon les voisins", "apercu": "mur_1111",
      "rows": [
        "...............D",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................"
      ]
    },
    "mur_coin_so": {
      "label": "Coin intérieur bas gauche", "categorie": "Murs selon les voisins", "apercu": "mur_1111",
      "rows": [
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "D..............."
      ]
    },
    "mur_coin_se": {
      "label": "Coin intérieur bas droit", "categorie": "Murs selon les voisins", "apercu": "mur_1111",
      "rows": [
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "...............D"
      ]
    },
    "mur_deco_tache": {
      "label": "Décor mur : tache d'humidité", "categorie": "Variantes (anti-répétition)", "apercu": "mur_0000",
      "rows": [
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        ".........CC.....",
        "........CCCC....",
        ".........CCc....",
        "..........C.....",
        "..........C.....",
        "..........c.....",
        "................",
        "................",
        "................"
      ]
    },
    "mur_deco_fissure": {
      "label": "Décor mur : fissure", "categorie": "Variantes (anti-répétition)", "apercu": "mur_0000",
      "rows": [
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "....k...........",
        "....k...........",
        ".....k..........",
        ".....kk.........",
        "......k.........",
        ".......k........",
        "................",
        "................",
        "................",
        "................"
      ]
    },
    "mur_deco_prise": {
      "label": "Décor mur : prise électrique", "categorie": "Variantes (anti-répétition)", "apercu": "mur_0000",
      "rows": [
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "...........wWW..",
        "...........DWD..",
        "...........WWW..",
        "................",
        "................",
        "................",
        "................"
      ]
    },
    "mur_deco_dechire": {
      "label": "Décor mur : papier déchiré", "categorie": "Variantes (anti-répétition)", "apercu": "mur_0000",
      "rows": [
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "..CC............",
        ".CCC............",
        "..Ck............",
        "..k.............",
        "................",
        "................",
        "................",
        "................",
        "................"
      ]
    },
    "ombre_mur": {
      "label": "Ombre au pied d'un mur", "categorie": "Variantes (anti-répétition)", "apercu": "sol",
      "rows": [
        "zzzzzzzzzzzzzzzz",
        "zzzzzzzzzzzzzzzz",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................"
      ]
    },
    "sol_2": {
      "label": "Sol, variante 2", "categorie": "Variantes (anti-répétition)",
      "rows": [
        "ccCCCCcCCcCCCCCC",
        "CCCCCCCCcCCCCCCC",
        "CCCCCCCCCCCCCCCc",
        "cCCCCCCCCCcCCCCC",
        "cCCCCCCCcCccCCCC",
        "CCCCCCCCCCCCCCCC",
        "CCCCCCCCCCCcCCCC",
        "CCCCCCCCCCCCCCcC",
        "cCCCCCCcCCCCCCCC",
        "CcCCCCCCccCCCCCC",
        "CCCCCCCCCCCCCCcc",
        "CCCCCcCCCccCCCCC",
        "CcCCCCcCCCCCCCCC",
        "CCCCCCCCCCCCCCCC",
        "CCCCCCCCCCCCCCCC",
        "CCCCCcCCCCCCCCCc"
      ]
    },
    "sol_3": {
      "label": "Sol, variante 3", "categorie": "Variantes (anti-répétition)",
      "rows": [
        "cCCCccCCCCCcCCcC",
        "CCccCCcCCCCCcCCC",
        "CcCCCccCCCCCCCCC",
        "cCCCCCCCCCCCCCCc",
        "CCCCCCCCCcCCCCCC",
        "CcCCCccCCCCCCCCC",
        "CCCcCcCCCCCCCCcC",
        "kCCCcCCCCCCCCCCC",
        "CCCCCCkCCCCCCCCC",
        "CCCCCCcCCCCCCCCC",
        "CCCCCCCCCCCCCCCC",
        "CcCCCCCCCCCCCcCC",
        "CCcCCCCCCCCCCCCC",
        "CCCCCCCCCCCCcCCC",
        "CcCCCCCCCCCCCCCC",
        "CCCCCCCCCCCCCCCC"
      ]
    },
    "sol_4": {
      "label": "Sol, variante 4 (usé)", "categorie": "Variantes (anti-répétition)",
      "rows": [
        "cCCCCkCkCCCCCCcc",
        "CCCcCCCCCCCcCCCC",
        "CCcCCCcCCCCCCCcC",
        "CCCCCCCCCCCCCCCC",
        "CcCCCCCcCCCCCCCC",
        "cCCCCCCCCcCCCkCC",
        "CCCCCCCkCCCCCCcC",
        "cCCCCkCCCCCCCCCc",
        "cCCCCCCCCCCCCCCC",
        "CCCCCcCcCCCCCCCC",
        "CCCCcCCcCCCCCcCC",
        "CCCCCCcCcCCCCkcC",
        "CCkcCCCCCCkcCCCC",
        "CCCCCCCCCcCCCcCC",
        "CCCCCkCCCCCCCCCC",
        "CCCCCCCCCCCCCCcC"
      ]
    },
    "sol_m": {
      "label": "Sol, miroir", "categorie": "Variantes (anti-répétition)", "mirror": "sol"
    },
    "sol_2_m": {
      "label": "Sol, variante 2 miroir", "categorie": "Variantes (anti-répétition)", "mirror": "sol_2"
    },
    "sol_3_m": {
      "label": "Sol, variante 3 miroir", "categorie": "Variantes (anti-répétition)", "mirror": "sol_3"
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
      "label": "Sortie ouverte", "categorie": "Cases", "from": "sortie",
      "recolor": {"d":"K","n":"K","q":"K","D":"G"}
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
      "label": "Caisse sur une cible", "categorie": "Objets mobiles", "apercu": "cible", "from": "caisse",
      "recolor": {"t":"g","D":"L"}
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
      "label": "Personnage (droite)", "categorie": "Personnage", "apercu": "sol", "mirror": "perso_gauche"
    },
    "smiler": {
      "label": "Smiler (zones sombres)", "categorie": "Entités", "apercu": "sol",
      "rows": [
        "................",
        ".....DDDDDD.....",
        "...DDKKKKKKDD...",
        "..DKKKKKKKKKKD..",
        ".DKKllKKKKllKKD.",
        ".DKlWWlKKlWWlKD.",
        ".DKKllKKKKllKKD.",
        ".DKKKKKKKKKKKKD.",
        ".DWKKKKKKKKKKWD.",
        ".DKWKWKWKWKWKWD.",
        "..KWWWWWWWWWWK..",
        "..DKWKWKWKWKWD..",
        "...DKKKKKKKKD...",
        ".....DDDDDD.....",
        "................",
        "................"
      ]
    },
    "smiler_eclaire": {
      "label": "Smiler pris dans la lampe (disparaît)", "categorie": "Entités", "apercu": "sol", "from": "smiler",
      "recolor": {"K":"G","D":".","l":"G"}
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
