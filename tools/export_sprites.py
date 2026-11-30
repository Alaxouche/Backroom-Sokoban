"""Exporte les sprites pixel art de assets/sprites/sprites.js en PNG.

Usage (depuis la racine du projet) :
    python tools/export_sprites.py

Aucune dépendance : seulement la bibliothèque standard Python.
Produit :
    assets/sprites/png/<nom>.png        taille d'origine (16x16)
    assets/sprites/png/x4/<nom>.png     agrandi x4 (64x64), pixels nets
    assets/sprites/png/spritesheet.png  toutes les images côte à côte (16 px)
    assets/sprites/png/spritesheet.txt  ordre des images dans la spritesheet
"""
import json
import struct
import sys
import zlib
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
SOURCE = RACINE / "assets" / "sprites" / "sprites.js"
SORTIE = RACINE / "assets" / "sprites" / "png"


def charger():
    texte = SOURCE.read_text(encoding="utf-8")
    debut = texte.index("{")
    fin = texte.rindex("}") + 1
    return json.loads(texte[debut:fin])


def couleur(hexa):
    if hexa is None:
        return (0, 0, 0, 0)
    h = hexa.lstrip("#")
    r, g, b = int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)
    a = int(h[6:8], 16) if len(h) == 8 else 255
    return (r, g, b, a)


def melanger(dessous, dessus):
    """Compose un pixel RGBA par-dessus un autre (alpha 'over')."""
    a = dessus[3] / 255
    if a == 1:
        return dessus
    if a == 0:
        return dessous
    b = dessous[3] / 255
    sortie_a = a + b * (1 - a)
    if sortie_a == 0:
        return (0, 0, 0, 0)
    canaux = [
        round((dessus[i] * a + dessous[i] * b * (1 - a)) / sortie_a) for i in range(3)
    ]
    return (*canaux, round(sortie_a * 255))


def resoudre(nom, donnees, cache):
    """Renvoie la grille de pixels RGBA (liste de lignes) d'un sprite."""
    if nom in cache:
        return cache[nom]
    sprites, palette, taille = donnees["sprites"], donnees["palette"], donnees["taille"]
    s = sprites[nom]

    if "mirror" in s:
        grille = [list(reversed(ligne)) for ligne in resoudre(s["mirror"], donnees, cache)]
    elif "from" in s:
        # recoloration : on repart des lignes de texte du sprite source
        source = sprites[s["from"]]
        lignes = ["".join(s["recolor"].get(ch, ch) for ch in l) for l in source["rows"]]
        grille = dessiner(lignes, palette, taille, nom)
        if "base" in source:
            grille = superposer(resoudre(source["base"], donnees, cache), grille)
    else:
        grille = dessiner(s["rows"], palette, taille, nom)
        if "base" in s:
            grille = superposer(resoudre(s["base"], donnees, cache), grille)

    cache[nom] = grille
    return grille


def dessiner(lignes, palette, taille, nom):
    if len(lignes) != taille:
        sys.exit(f"[{nom}] {len(lignes)} lignes au lieu de {taille}")
    grille = []
    for i, ligne in enumerate(lignes):
        if len(ligne) != taille:
            sys.exit(f"[{nom}] ligne {i} : {len(ligne)} caractères au lieu de {taille}")
        rangee = []
        for ch in ligne:
            if ch not in palette:
                sys.exit(f"[{nom}] caractère inconnu dans la palette : {ch!r}")
            rangee.append(couleur(palette[ch]))
        grille.append(rangee)
    return grille


def superposer(dessous, dessus):
    return [[melanger(a, b) for a, b in zip(l1, l2)] for l1, l2 in zip(dessous, dessus)]


def agrandir(grille, facteur):
    sortie = []
    for ligne in grille:
        large = [px for px in ligne for _ in range(facteur)]
        sortie.extend([large] * facteur)
    return sortie


def ecrire_png(chemin, grille):
    hauteur, largeur = len(grille), len(grille[0])
    brut = b"".join(
        b"\x00" + b"".join(struct.pack("BBBB", *px) for px in ligne) for ligne in grille
    )

    def bloc(type_, data):
        c = struct.pack(">I", len(data)) + type_ + data
        return c + struct.pack(">I", zlib.crc32(type_ + data) & 0xFFFFFFFF)

    png = b"\x89PNG\r\n\x1a\n"
    png += bloc(b"IHDR", struct.pack(">IIBBBBB", largeur, hauteur, 8, 6, 0, 0, 0))
    png += bloc(b"IDAT", zlib.compress(brut, 9))
    png += bloc(b"IEND", b"")
    chemin.write_bytes(png)


def main():
    donnees = charger()
    (SORTIE / "x4").mkdir(parents=True, exist_ok=True)
    cache = {}
    noms = list(donnees["sprites"].keys())
    for nom in noms:
        grille = resoudre(nom, donnees, cache)
        ecrire_png(SORTIE / f"{nom}.png", grille)
        ecrire_png(SORTIE / "x4" / f"{nom}.png", agrandir(grille, 4))

    # spritesheet horizontale
    taille = donnees["taille"]
    feuille = [[px for nom in noms for px in cache[nom][y]] for y in range(taille)]
    ecrire_png(SORTIE / "spritesheet.png", feuille)
    lignes = [f"{i}\t{nom}\tx={i * taille}" for i, nom in enumerate(noms)]
    (SORTIE / "spritesheet.txt").write_text("\n".join(lignes) + "\n", encoding="utf-8")
    print(f"{len(noms)} sprites exportés dans {SORTIE}")


if __name__ == "__main__":
    main()
