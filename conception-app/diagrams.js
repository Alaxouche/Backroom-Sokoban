// Diagrammes par défaut (syntaxe Mermaid : https://mermaid.js.org/syntax/classDiagram.html).
// Les modifications faites dans l'app sont gardées dans le navigateur (localStorage).
// Pour les partager au groupe : bouton "Exporter le projet (.json)", ou recopier le code ici.

window.DIAGRAMMES_DEFAUT = [
  {
    id: "classes-v1",
    groupe: "Brouillons (transcription papier)",
    titre: "Classes - 1er jet (18/11)",
    description: "Transcription fidèle de la feuille du 18/11. Les flèches d'héritage ont été ajoutées (sur papier : simples traits).",
    notes: "Problèmes détaillés dans docs/revue-conception.md (notation, doublons, Trou n'est pas un Mur, 4 méthodes Deplacer, affichage dans le modèle...).",
    code: `classDiagram
direction LR

class Niveau {
  Map* map
  musique
  m_nbl
  m_nbc
  ObjetMobile*** objets_mobiles
  numero_niveau
  +DeplacerGauche()
  +DeplacerDroite()
  +DeplacerHaut()
  +DeplacerBas()
  +fini()
  +lancerMusique()
  +arreterMusique()
  +bougerSortie()
  +afficher()
}

class Map {
  m_nbl
  m_nbc
  ObjetFixe*** objets_fixes
  Zones* zones
  +afficher()
  +afficher(p : ObjetGraphiqueMobile)
  +setCase()
  +getCase()
}

class Zones {
  +afficher()*
}
class HotZone {
  m_nbl
  m_nbc
  +afficher()
}
class SafeZone {
  m_nbl
  m_nbc
  +afficher()
}

class ObjetFixe {
  m_i
  m_j
  m_type
  +get_i()
  +get_j()
  +get_type()
  +afficher()*
}
class Mur {
  +afficher()
}
class Couloir {
  +afficher()
}
class Sortie {
  +afficher()
}
class Trou {
  bool bouche
  +afficher()
}
class Cible {
  bool OK
  +afficher()
}

class ObjetMobile {
  m_i
  m_j
  m_type
  +get_i()
  +get_j()
  +get_type()
  +deplacer()
  +afficher()*
}
%% Sur la feuille : une méthode sans nom, transcrite en deplacer()
class Caisse {
  +afficher()
}
class Perso {
  +afficher()
}
class ObjetParasite {
  +afficher()
}

Niveau *-- Map
Niveau *-- ObjetMobile
Map *-- Zones
Map *-- ObjetFixe
Zones <|-- HotZone
Zones <|-- SafeZone
ObjetFixe <|-- Mur
ObjetFixe <|-- Couloir
ObjetFixe <|-- Sortie
ObjetFixe <|-- Trou
ObjetFixe <|-- Cible
ObjetMobile <|-- Caisse
ObjetMobile <|-- Perso
ObjetMobile <|-- ObjetParasite`
  },
  {
    id: "classes-analyse",
    groupe: "Version corrigée (proposition)",
    titre: "Classes - analyse",
    description: "Classes du domaine, attributs seulement (comme le diagramme de classes d'analyse du Démineur).",
    notes: "",
    code: `classDiagram
direction TB

class Partie {
  -nbCoups : int
  -nbPoussees : int
  -gagnee : bool
  -perdue : bool
}
class Niveau {
  -numero : int
  -nom : string
  -/ nbCaissesRangees : int
}
class Map {
  -nbL : int
  -nbC : int
}
class Case {
  <<abstract>>
  -i : int
  -j : int
}
class Sol
class Mur
class Cible
class Trou {
  -bouche : bool
}
class Sortie
class Zone {
  -sombre : bool
}
class ObjetMobile {
  <<abstract>>
  -i : int
  -j : int
}
class Personnage {
  -direction : int
}
class Caisse
class Smiler {
  -vivant : bool
}
class Lampe {
  -angle : float
  -portee : float
}

Partie "0..1" --> "1" Niveau : Utilise
Niveau "1" *-- "1" Map : Contient
Map "1" *-- "nbL x nbC" Case : Cases
Map "1" *-- "0..*" Zone : Zones
Niveau "1" *-- "1..*" ObjetMobile : Mobiles
Personnage "1" *-- "1" Lampe : Porte

Case <|-- Sol
Case <|-- Mur
Case <|-- Cible
Case <|-- Trou
Case <|-- Sortie
ObjetMobile <|-- Personnage
ObjetMobile <|-- Caisse
ObjetMobile <|-- Smiler`
  },
  {
    id: "modele",
    groupe: "Version corrigée (proposition)",
    titre: "Classes - technique",
    description: "Cœur du jeu en C++, sans interface ni HUD. Les grilles sont des matrices de pointeurs (***). Types simples uniquement : int, float, bool, char, string.",
    notes: "",
    code: `classDiagram
direction TB

class Partie {
  -nbCoups : int
  -nbPoussees : int
  -gagnee : bool
  -perdue : bool
  -fichierNiveau : string
  +Partie(fichierNiveau : string)
  +jouer(d : int) bool
  +viserLampe(x : float, y : float)
  +mettreAJour(dt : float)
  +recommencer()
  +estGagnee() bool
  +estPerdue() bool
  +getNbCoups() int
}

class Niveau {
  -numero : int
  -nom : string
  -nbL : int
  -nbC : int
  -mobiles : ObjetMobile*** [nbL][nbC]
  -smilers : Smiler** [nbSmilers]
  -nbSmilers : int
  +Niveau(fichier : string)
  +deplacerJoueur(d : int) int
  +mettreAJour(dt : float)
  +orienterLampe(x : float, y : float)
  +estResolu() bool
  +joueurDansLeNoir() bool
  +joueurTouche() bool
  +getMobile(i : int, j : int) ObjetMobile*
  -estLibre(i : int, j : int) bool
}

class Map {
  -nbL : int
  -nbC : int
  -cases : Case*** [nbL][nbC]
  -zones : Zone** [nbZones]
  -nbZones : int
  +Map(nbL : int, nbC : int)
  +getCase(i : int, j : int) Case*
  +setCase(i : int, j : int, c : Case*)
  +estDansMap(i : int, j : int) bool
  +estSombre(i : int, j : int) bool
  +ajouterZone(z : Zone*)
  +getNbL() int
  +getNbC() int
}

class Case {
  <<abstract>>
  #i : int
  #j : int
  #type : char
  +estTraversable() bool*
  +accepteCaisse() bool*
  +recevoirCaisse() bool
  +getType() char
}
class Sol {
  +estTraversable() bool
  +accepteCaisse() bool
}
class Mur {
  +estTraversable() bool
  +accepteCaisse() bool
}
class Cible {
  +estTraversable() bool
  +accepteCaisse() bool
}
class Trou {
  <<bonus>>
  -bouche : bool
  +estTraversable() bool
  +accepteCaisse() bool
  +recevoirCaisse() bool
  +estBouche() bool
}
class Sortie {
  <<décor>>
  +estTraversable() bool
  +accepteCaisse() bool
}

class Zone {
  <<bonus>>
  -i : int
  -j : int
  -largeur : int
  -hauteur : int
  -sombre : bool
  +Zone(i : int, j : int, largeur : int, hauteur : int, sombre : bool)
  +contient(i : int, j : int) bool
  +estSombre() bool
}

class ObjetMobile {
  <<abstract>>
  #i : int
  #j : int
  #type : char
  +getI() int
  +getJ() int
  +getType() char
  +setPosition(i : int, j : int)
  +deplacer(d : int)
}
class Personnage {
  -direction : int
  +Personnage(i : int, j : int)
  +getDirection() int
  +setDirection(d : int)
}
class Lampe {
  <<bonus>>
  -angle : float
  -demiOuverture : float
  -portee : float
  +orienterVers(x : float, y : float, depuisX : float, depuisY : float)
  +couvre(depuisX : float, depuisY : float, x : float, y : float) bool
}
class Caisse {
  +Caisse(i : int, j : int)
}
class Smiler {
  <<bonus>>
  -x : float
  -y : float
  -vitesse : float
  -exposition : float
  -vivant : bool
  +Smiler(i : int, j : int)
  +poursuivre(x : float, y : float, dt : float)
  +exposer(dt : float)
  +reposer(dt : float)
  +estVivant() bool
}

Partie "1" *-- "1" Niveau : niveau
Niveau "1" *-- "1" Map : map
Niveau "1" *-- "0..*" ObjetMobile : mobiles
Niveau "1" --> "1" Personnage : joueur
Niveau "1" *-- "0..*" Smiler : smilers
Personnage "1" *-- "1" Lampe : lampe
Map "1" *-- "nbL x nbC" Case : cases
Map "1" *-- "0..*" Zone : zones

Case <|-- Sol
Case <|-- Mur
Case <|-- Cible
Case <|-- Trou
Case <|-- Sortie
ObjetMobile <|-- Personnage
ObjetMobile <|-- Caisse
ObjetMobile <|-- Smiler`
  },
  {
    id: "cas-utilisation",
    groupe: "Autres diagrammes",
    titre: "Cas d'utilisation",
    description: "Même structure que l'étude de cas du Démineur : un cas principal, des cas <<secondaire>> et <<support>> qui l'étendent.",
    notes: "",
    code: `flowchart LR
  joueur(["Joueur"])

  subgraph sys["MonSokoban"]
    direction TB
    uc2(["#lt;#lt;secondaire#gt;#gt;<br>Choisir un niveau"])
    uc1([Jouer une partie de MonSokoban])
    uc4([Recommencer le niveau])
    uc5([Orienter la lampe torche])
    uc3(["#lt;#lt;support#gt;#gt;<br>Consulter l'aide"])
  end

  joueur --- uc1
  joueur --- uc2
  joueur --- uc3
  joueur --- uc4
  joueur --- uc5

  uc2 -.->|extend| uc1
  uc3 -.->|extend| uc1
  uc4 -.->|extend| uc1
  uc5 -.->|extend| uc1`
  },
  {
    id: "sequence-partie",
    groupe: "Autres diagrammes",
    titre: "Séquence - jouer une partie",
    description: "Vue d'ensemble : le joueur et le système MonSokoban, boucle de partie jusqu'à la victoire ou la défaite.",
    notes: "",
    code: `sequenceDiagram
  actor J as :Joueur
  participant S as :MonSokoban

  J->>S: Partie(fichierNiveau)
  loop partie
    alt touché par un smiler
      break perdu
        J->>S: jouer(d)
        S-->>J: Perdu !
      end
    else toutes les caisses rangées
      break gagné
        J->>S: jouer(d)
        S-->>J: Gagné !
      end
    else sinon
      alt se déplacer
        J->>S: jouer(d)
        S-->>J: affiche la nouvelle position
      else orienter la lampe
        J->>S: viserLampe(x, y)
      else recommencer
        J->>S: recommencer()
        S-->>J: affiche le niveau de départ
      end
    end
  end`
  },
  {
    id: "sequence-coup",
    groupe: "Autres diagrammes",
    titre: "Séquence - jouer un coup",
    description: "Le joueur demande un déplacement dans la direction d (0 haut, 1 bas, 2 gauche, 3 droite).",
    notes: "",
    code: `sequenceDiagram
  actor J as Joueur
  participant P as :Partie
  participant N as :Niveau
  participant M as :Map

  J->>P: jouer(d)
  P->>N: deplacerJoueur(d)
  N->>M: estDansMap(i2, j2)
  alt une caisse est en (i2, j2)
    N->>M: getCase(i3, j3).accepteCaisse()
    alt refusé ou case occupée
      N-->>P: 0
    else accepté
      N->>M: getCase(i3, j3).recevoirCaisse()
      alt trou ouvert (bonus)
        N->>N: supprimer la caisse
      else sinon
        N->>N: caisse.deplacer(d)
      end
      N->>N: joueur.deplacer(d)
      N-->>P: 2
    end
  else pas de caisse
    N->>M: getCase(i2, j2).estTraversable()
    alt non traversable
      N-->>P: 0
    else traversable
      N->>N: joueur.deplacer(d)
      N-->>P: 1
    end
  end
  alt résultat 0
    P-->>J: false
  else résultat 1 ou 2
    P->>P: nbCoups++
    P->>N: estResolu()
    N-->>P: résolu
    P-->>J: true
  end`
  },
  {
    id: "sequence-temps-reel",
    groupe: "Autres diagrammes",
    titre: "Séquence - boucle temps réel (lampe, smilers)",
    description: "Lampe orientée vers la souris et smilers mis à jour à chaque image.",
    notes: "",
    code: `sequenceDiagram
  actor J as Joueur
  participant P as :Partie
  participant N as :Niveau
  participant L as :Lampe
  participant S as :Smiler

  J->>P: viserLampe(x, y)
  P->>N: orienterLampe(x, y)
  N->>L: orienterVers(x, y, joueurX, joueurY)

  loop toutes les 16 ms
    P->>P: mettreAJour(dt)
    P->>N: mettreAJour(dt)
    opt joueurDansLeNoir()
      loop chaque smiler vivant
        N->>S: poursuivre(joueurX, joueurY, dt)
      end
    end
    loop chaque smiler vivant
      N->>L: couvre(joueurX, joueurY, smilerX, smilerY)
      alt dans le faisceau
        N->>S: exposer(dt)
      else hors du faisceau
        N->>S: reposer(dt)
      end
    end
    P->>N: joueurTouche()
    N-->>P: touché
  end`
  },
  {
    id: "sequence-chargement",
    groupe: "Autres diagrammes",
    titre: "Séquence - charger un niveau",
    description: "Lecture du fichier niveau et construction de la grille.",
    notes: "",
    code: `sequenceDiagram
  actor J as Joueur
  participant P as :Partie
  participant N as :Niveau
  participant M as :Map

  J->>P: Partie(fichierNiveau)
  P->>N: Niveau(fichierNiveau)
  N->>N: lire le fichier
  alt fichier absent ou invalide
    N-->>P: erreur
    P-->>J: niveau non chargé
  else fichier valide
    N->>M: Map(nbL, nbC)
    loop chaque caractère de la grille
      N->>M: setCase(i, j, c)
    end
    N-->>P: niveau prêt
    P-->>J: partie prête
  end`
  },
  {
    id: "etats-partie",
    groupe: "Autres diagrammes",
    titre: "États d'une partie",
    description: "Cycle de vie d'une partie.",
    notes: "",
    code: `stateDiagram-v2
  direction LR
  state "En cours" as EnCours
  state "Gagnée" as Gagnee
  state "Perdue" as Perdue
  [*] --> EnCours : Partie(fichierNiveau)
  EnCours --> EnCours : jouer() / mettreAJour() / recommencer()
  EnCours --> Gagnee : estResolu()
  EnCours --> Perdue : joueurTouche()
  Perdue --> EnCours : recommencer()
  Gagnee --> [*]`
  },
  {
    id: "etats-smiler",
    groupe: "Autres diagrammes",
    titre: "États d'un smiler (bonus)",
    description: "Comportement d'un smiler.",
    notes: "",
    code: `stateDiagram-v2
  direction LR
  state "Exposé" as Expose
  [*] --> Attente
  Attente --> Poursuite : le joueur entre dans le noir
  Poursuite --> Attente : le joueur sort du noir
  Attente --> Expose : pris dans le faisceau
  Poursuite --> Expose : pris dans le faisceau
  Expose --> Poursuite : sort du faisceau
  Expose --> Disparu : 0,6 s dans le faisceau
  Poursuite --> [*] : touche le joueur
  Disparu --> [*]`
  },
  {
    id: "planning",
    groupe: "Gestion de projet",
    titre: "Planning (Gantt)",
    description: "Diagramme de Gantt demandé dans le rapport de projet. Rendu : dimanche 21 février 2027, 23h59, dossier ProjetMonSokoban sur l'ENT.",
    notes: "À ajuster avec les dates réelles des vacances et des séances avec la MOA. Mettre à jour à chaque réunion (tâches done / active).",
    code: `gantt
  title Planning MonSokoban (binôme)
  dateFormat YYYY-MM-DD
  axisFormat %d/%m

  section Conception
  Cahier des charges, maquettes papier    :done, c1, 2026-11-05, 2026-11-18
  Diagrammes UML, dossier, maquettes numériques :active, c2, 2026-11-18, 2026-12-13
  Validation par la MOA                   :milestone, m1, 2026-12-13, 0d

  section Développement C++ / Qt
  Modèle et tests unitaires               :d1, 2026-12-14, 2027-01-10
  Niveaux (fichiers texte)                :d2, 2027-01-04, 2027-01-24
  Interface Qt (écrans, dessin, contrôles) :d3, 2027-01-04, 2027-01-31
  Version minimale terminée               :milestone, m2, 2027-01-31, 0d
  Temps réel fluide, lampe, smilers       :d5, 2027-01-25, 2027-02-10
  Bonus (temps, codes, scores)            :d4, 2027-02-01, 2027-02-14
  Gel des fonctionnalités                 :milestone, m3, 2027-02-14, 0d

  section Tests et documents
  Tests et corrections                    :t1, 2027-02-08, 2027-02-19
  Manuel développeur                      :t3, 2027-01-25, 2027-02-19
  Manuel utilisateur (captures)           :t2, 2027-02-08, 2027-02-19
  Rapport de projet                       :t4, 2027-02-08, 2027-02-21
  Rendu ENT 23h59                         :crit, milestone, m4, 2027-02-21, 0d`
  }
];
