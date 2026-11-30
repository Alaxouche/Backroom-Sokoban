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
    id: "modele",
    groupe: "Version corrigée (proposition)",
    titre: "Classes - modèle du jeu",
    description: "Cœur du jeu en C++ pur (aucune classe Qt) : règles, état, annulation, temps réel. Le principe du Sokoban reste sur la grille ; les éléments marqués bonus (smilers, lampe, trous, zones) s'y ajoutent sans le changer.",
    notes: "Conventions : un membre qui est un objet du jeu est dessiné comme association (pas répété en attribut). Les types valeur (Position, Vecteur, EtatNiveau, énumérations) restent en attribut. Méthodes en italique = abstraites. Position = case logique (règles) ; Vecteur = position continue (affichage fluide, smilers).",
    code: `classDiagram
direction TB

class Partie {
  -nbCoups : int
  -nbPoussees : int
  -tempsEcoule : float
  -annulationsMax : int
  -annulationsRestantes : int
  -etat : EtatPartie
  -etatInitial : EtatNiveau
  +Partie(n : Niveau, annulationsMax : int)
  +jouer(d : Direction) bool
  +viser(cible : Vecteur)
  +mettreAJour(dt : float)
  +annuler() bool
  +recommencer()
  +getEtat() EtatPartie
  +getNiveau() Niveau
  +getNbCoups() int
  +getNbPoussees() int
  +getTemps() float
}

class Historique {
  -pile : stack~EtatNiveau~
  +empiler(e : EtatNiveau)
  +depiler() EtatNiveau
  +estVide() bool
  +vider()
}

class EtatNiveau {
  <<struct>>
  +posJoueur : Position
  +orientation : Direction
  +posCaisses : vector~Position~
  +posSmilers : vector~Vecteur~
  +smilersVivants : vector~bool~
  +trousBouches : vector~bool~
}

class Niveau {
  -numero : int
  -nom : string
  +Niveau(numero : int, nom : string, lignes : vector~string~)
  +deplacerJoueur(d : Direction) ResultatCoup
  +mettreAJour(dt : float)
  +orienterLampe(cible : Vecteur)
  +estResolu() bool
  +joueurDansLeNoir() bool
  +joueurTouche() bool
  +capturerEtat() EtatNiveau
  +restaurerEtat(e : EtatNiveau)
  +getMap() Map
  +getJoueur() Personnage
  +getCaisses() vector~Caisse~
  +getSmilers() vector~Smiler~
  -caisseEn(p : Position) Caisse*
  -estOccupe(p : Position) bool
  -prochaineCaseVers(depart : Position, but : Position) Position
  -estVisible(depuis : Vecteur, p : Vecteur) bool
}

class Map {
  -nbLignes : int
  -nbColonnes : int
  -cibles : vector~Position~
  +Map(lignes : vector~string~)
  +getCase(p : Position) Case
  +estDansMap(p : Position) bool
  +estEclairee(p : Position) bool
  +ajouterZone(z : Zone)
  +getCibles() vector~Position~
  +getEtatTrous() vector~bool~
  +setEtatTrous(e : vector~bool~)
  +getNbLignes() int
  +getNbColonnes() int
}

class Case {
  <<abstract>>
  +estTraversable() bool*
  +accepteCaisse() bool*
  +recevoirCaisse() bool
  +getType() TypeCase*
}
class Sol {
  +estTraversable() bool
  +accepteCaisse() bool
  +getType() TypeCase
}
class Mur {
  +estTraversable() bool
  +accepteCaisse() bool
  +getType() TypeCase
}
class Cible {
  +estTraversable() bool
  +accepteCaisse() bool
  +getType() TypeCase
}
class Trou {
  <<bonus>>
  -bouche : bool
  +estTraversable() bool
  +accepteCaisse() bool
  +recevoirCaisse() bool
  +getType() TypeCase
  +estBouche() bool
  +setBouche(b : bool)
}
class Sortie {
  <<décor>>
  +estTraversable() bool
  +accepteCaisse() bool
  +getType() TypeCase
}

class Zone {
  <<bonus>>
  -coin : Position
  -largeur : int
  -hauteur : int
  -type : TypeZone
  +Zone(coin : Position, largeur : int, hauteur : int, type : TypeZone)
  +contient(p : Position) bool
  +getType() TypeZone
}

class ObjetMobile {
  <<abstract>>
  #pos : Position
  #posAffichee : Vecteur
  #ObjetMobile(p : Position)
  +getPosition() Position
  +getPosAffichee() Vecteur
  +setPosition(p : Position)
  +deplacer(d : Direction)
  +avancer(dt : float, vitesse : float)
  +estEnMouvement() bool
}
class Personnage {
  -orientation : Direction
  +Personnage(p : Position)
  +deplacer(d : Direction)
  +getOrientation() Direction
  +setOrientation(d : Direction)
  +getLampe() Lampe
}
class Lampe {
  <<bonus>>
  -angle : float
  -demiOuverture : float
  -portee : float
  +orienterVers(cible : Vecteur, depuis : Vecteur)
  +couvre(depuis : Vecteur, p : Vecteur) bool
  +getAngle() float
}
class Caisse {
  +Caisse(p : Position)
}
class Smiler {
  <<bonus>>
  -vitesse : float
  -exposition : float
  -vivant : bool
  +Smiler(p : Position)
  +poursuivre(cible : Vecteur, dt : float)
  +exposer(dt : float)
  +reposer(dt : float)
  +estVivant() bool
}

class Position {
  <<struct>>
  +ligne : int
  +colonne : int
  +voisine(d : Direction) Position
  +operator==(p : Position) bool
}
class Vecteur {
  <<struct>>
  +x : float
  +y : float
  +distance(v : Vecteur) float
}
class Direction {
  <<enumeration>>
  HAUT
  BAS
  GAUCHE
  DROITE
}
class TypeCase {
  <<enumeration>>
  SOL
  MUR
  CIBLE
  TROU
  TROU_BOUCHE
  SORTIE
}
class TypeZone {
  <<enumeration>>
  SURE
  SOMBRE
}
class ResultatCoup {
  <<enumeration>>
  BLOQUE
  DEPLACE
  POUSSEE
  CAISSE_TOMBEE
}
class EtatPartie {
  <<enumeration>>
  EN_COURS
  GAGNEE
  PERDUE
}

Partie "1" *-- "1" Niveau : niveau
Partie "1" *-- "1" Historique : historique
Niveau ..> EtatNiveau : crée / restaure
Niveau "1" *-- "1" Map : map
Niveau "1" *-- "1" Personnage : joueur
Niveau "1" *-- "1..*" Caisse : caisses
Niveau "1" *-- "0..*" Smiler : smilers
Personnage "1" *-- "1" Lampe : lampe
Map "1" *-- "nbL x nbC" Case : cases
Map "1" *-- "0..*" Zone : zones
Map "1" --> "0..*" Trou : trous

Case <|-- Sol
Case <|-- Mur
Case <|-- Cible
Case <|-- Trou
Case <|-- Sortie
ObjetMobile <|-- Personnage
ObjetMobile <|-- Caisse
ObjetMobile <|-- Smiler

note for Partie "Un coup = un déplacement ou une poussée\\n(définition du sujet). jouer() est refusé tant que\\nle joueur glisse encore vers sa case.\\nAucune classe Qt : modèle indépendant de l'interface."
note for Niveau "Règles sur la grille : une seule caisse poussée,\\njamais tirée. estResolu() = toutes les caisses\\nsur une cible. mettreAJour(dt) : animation fluide,\\nsmilers, lampe, contact (temps réel)."
note for Smiler "Ne se déplace que sur les cases sombres,\\net seulement quand le joueur est dans le noir.\\nDisparaît après 0,6 s dans le faisceau."`
  },
  {
    id: "architecture",
    groupe: "Version corrigée (proposition)",
    titre: "Classes - architecture Qt (MVC)",
    description: "Interface Qt (fenêtre, écrans, dessin, gestionnaires d'événements) autour du modèle C++ pur. Le sujet impose Qt et demande une application la plus indépendante possible de l'interface.",
    notes: "Vue = widgets Qt + VueJeu (dessin, faisceau de la lampe). Contrôleur = gestionnaires d'événements Qt (clavier, souris, minuteur, slots on...()). Ils n'appellent que l'interface publique du modèle. VueJeu convertit les pixels de la souris en coordonnées de cases : le modèle ne connaît jamais les pixels.",
    code: `classDiagram
direction TB

namespace Qt {
  class QMainWindow
  class QWidget
}

namespace Interface {
  class FenetrePrincipale {
    -pile : QStackedWidget*
    +FenetrePrincipale()
    +afficherMenu()
    +afficherChoixNiveau()
    +lancerPartie(numero : int)
    +afficherFin()
  }
  class EcranMenu {
    -btnJouer : QPushButton*
    -btnCodeNiveau : QPushButton*
    -btnQuitter : QPushButton*
    +onJouer()
    +onCodeNiveau()
    +onQuitter()
  }
  class EcranChoixNiveau {
    -grilleNiveaux : QGridLayout*
    -btnPrecedent : QPushButton*
    +onNiveauChoisi(numero : int)
    +onPrecedent()
  }
  class EcranJeu {
    -minuteur : QTimer*
    -touchesEnfoncees : QSet
    -lblInfos : QLabel*
    -btnAnnuler : QPushButton*
    -btnRecommencer : QPushButton*
    -btnMenu : QPushButton*
    #keyPressEvent(e : QKeyEvent*)
    #keyReleaseEvent(e : QKeyEvent*)
    #mouseMoveEvent(e : QMouseEvent*)
    #paintEvent(e : QPaintEvent*)
    +onTic()
    +onAnnuler()
    +onRecommencer()
    +onPause()
  }
  class EcranFin {
    -lblMessage : QLabel*
    -lblCode : QLabel*
    -btnSuivant : QPushButton*
    -btnRejouer : QPushButton*
    +onSuivant()
    +onRejouer()
  }
  class EcranScores
  class EcranParametres
  class EcranAide
  class VueJeu {
    -sprites : QHash
    +dessiner(peintre : QPainter*, p : Partie)
    +tailleCase(n : Niveau, zone : QSize) int
    +versCases(point : QPoint) Vecteur
  }
  class Audio {
    +jouerMusique(nom : string)
    +jouerSon(nom : string)
    +setVolume(v : int)
  }
}

namespace Modele {
  class Partie {
    voir le diagramme du modèle
  }
  class ModeDeJeu {
    <<abstract>>
    +niveau(numero : int) Niveau*
    +nbNiveaux() int*
    +annulationsMax() int
  }
  class ModeNormal
  class ModeInfini {
    <<bonus>>
  }
  class ModeCustom {
    <<bonus>>
  }
  class ChargeurNiveau {
    -dossier : string
    +charger(numero : int) Niveau
    +nbNiveaux() int
    -valider(lignes : vector~string~)
  }
  class ErreurNiveau {
    <<exception>>
    +ErreurNiveau(message : string)
    +what() string
  }
  class GenerateurNiveau {
    <<bonus>>
    +generer(difficulte : int) Niveau
  }
  class Progression {
    -dernierReussi : int
    +estDebloque(numero : int) bool
    +valider(numero : int)
    +codeDe(numero : int) string
    +niveauDuCode(code : string) int
    +charger(fichier : string)
    +sauvegarder(fichier : string)
  }
  class TableauScores {
    +ajouter(s : Score)
    +meilleurs(niveau : int, n : int) vector~Score~
    +charger(fichier : string)
    +sauvegarder(fichier : string)
  }
  class Score {
    <<struct>>
    +nom : string
    +niveau : int
    +coups : int
    +temps : float
  }
  class Parametres {
    +volume : int
    +skin : string
    +charger(fichier : string)
    +sauvegarder(fichier : string)
  }
}

QMainWindow <|-- FenetrePrincipale
QWidget <|-- EcranMenu
QWidget <|-- EcranChoixNiveau
QWidget <|-- EcranJeu
QWidget <|-- EcranFin
QWidget <|-- EcranScores
QWidget <|-- EcranParametres
QWidget <|-- EcranAide

FenetrePrincipale "1" *-- "1..*" QWidget : écrans (pile)
FenetrePrincipale "1" *-- "1" Audio
FenetrePrincipale "1" *-- "1" Progression
FenetrePrincipale "1" *-- "1" TableauScores
FenetrePrincipale "1" *-- "1" Parametres
FenetrePrincipale "1" --> "1" ModeDeJeu : mode courant
FenetrePrincipale ..> ErreurNiveau : attrape
EcranJeu "1" *-- "0..1" Partie : partie
EcranJeu "1" *-- "1" VueJeu : vue
VueJeu ..> Partie : lit
TableauScores "1" *-- "0..*" Score : scores

ModeDeJeu <|-- ModeNormal
ModeDeJeu <|-- ModeInfini
ModeDeJeu <|-- ModeCustom
ModeNormal ..> ChargeurNiveau : utilise
ModeCustom ..> ChargeurNiveau : utilise
ModeInfini ..> GenerateurNiveau : utilise
ChargeurNiveau ..> ErreurNiveau : lance

note for EcranJeu "Contrôleur. minuteur : toutes les 16 ms, onTic()\\nappelle Partie::mettreAJour(dt) puis update().\\nmouseMoveEvent : setMouseTracking(true),\\nla souris oriente la lampe via Partie::viser()."`
  },
  {
    id: "cas-utilisation",
    groupe: "Autres diagrammes",
    titre: "Cas d'utilisation",
    description: "Ce que l'utilisateur peut faire avec MonSokoban. Mermaid n'a pas de vrai diagramme de cas d'utilisation : simulé avec un flowchart (StarUML ou PlantUML pour un rendu classique).",
    notes: "\"Pousser une caisse\" étend \"Se déplacer\" (seulement si une caisse est devant). \"Faire disparaître un smiler\" étend \"Orienter la lampe torche\" (seulement si la lampe vise un smiler). \"Lancer une partie\" inclut toujours le choix du mode. Le code de niveau est la suggestion du sujet pour reprendre au dernier niveau réussi.",
    code: `flowchart LR
  joueur(["Joueur"])
  createur(["Créateur de niveaux"])

  subgraph sys["Système : MonSokoban"]
    direction TB
    uc1([Lancer une partie])
    uc2([Choisir le mode de jeu])
    uc3([Choisir un niveau])
    uc13([Entrer un code de niveau])
    uc4([Se déplacer])
    uc5([Pousser une caisse])
    uc15([Orienter la lampe torche - bonus])
    uc16([Faire disparaître un smiler - bonus])
    uc6([Annuler un coup])
    uc7([Recommencer le niveau])
    uc8([Mettre en pause])
    uc9([Consulter les scores])
    uc10([Modifier les paramètres])
    uc14([Consulter l'aide])
    uc11([Quitter])
    uc12([Créer / éditer un niveau - bonus])
  end

  joueur --- uc1
  joueur --- uc13
  joueur --- uc4
  joueur --- uc15
  joueur --- uc6
  joueur --- uc7
  joueur --- uc8
  joueur --- uc9
  joueur --- uc10
  joueur --- uc14
  joueur --- uc11
  createur --- uc12
  createur -->|hérite de| joueur

  uc1 -.->|include| uc2
  uc3 -.->|extend| uc1
  uc5 -.->|extend| uc4
  uc16 -.->|extend| uc15`
  },
  {
    id: "sequence-coup",
    groupe: "Autres diagrammes",
    titre: "Séquence - jouer un coup",
    description: "Du clavier au modèle : ce qui se passe quand le joueur appuie sur une flèche. La logique est sur la grille ; l'animation fluide est faite ensuite par la boucle temps réel.",
    notes: "L'interface (EcranJeu) ne fait que transmettre la touche : toutes les règles sont dans Niveau, l'historique et les compteurs dans Partie. Une touche maintenue rejoue le coup à chaque fois que le joueur arrive sur sa case.",
    code: `sequenceDiagram
  actor J as Joueur
  participant E as EcranJeu
  participant P as Partie
  participant N as Niveau
  participant M as Map

  J->>E: appuie sur une flèche
  E->>E: keyPressEvent(e), mémorise la touche
  E->>P: jouer(DROITE)
  alt le joueur glisse encore vers sa case
    P-->>E: false (réessayé au prochain tic)
  else le joueur est arrivé
    P->>N: capturerEtat()
    N-->>P: avant
    P->>N: deplacerJoueur(DROITE)
    N->>M: estDansMap(dest)
    alt une caisse est sur dest
      N->>M: getCase(derrière).accepteCaisse()
      alt refusé, ou case déjà occupée
        N-->>P: BLOQUE
      else accepté
        N->>M: getCase(derrière).recevoirCaisse()
        alt true : trou ouvert, il se bouche (bonus)
          N->>N: supprimer la caisse
        else false
          N->>N: caisse.deplacer(DROITE)
        end
        N->>N: joueur.deplacer(DROITE)
        N-->>P: POUSSEE ou CAISSE_TOMBEE
      end
    else pas de caisse
      N->>M: getCase(dest).estTraversable()
      alt non traversable
        N-->>P: BLOQUE
      else traversable
        N->>N: joueur.deplacer(DROITE)
        N-->>P: DEPLACE
      end
    end
    alt BLOQUE
      P-->>E: false
      E->>E: secousse + son "bloqué"
    else le coup a eu lieu
      P->>P: historique.empiler(avant), nbCoups++
      P->>N: estResolu()
      Note over P,N: si true : etat = GAGNEE
      P-->>E: true
    end
  end
  Note over E,N: le glissement vers la nouvelle case est animé par la boucle temps réel`
  },
  {
    id: "sequence-temps-reel",
    groupe: "Autres diagrammes",
    titre: "Séquence - boucle temps réel (lampe, smilers)",
    description: "Ce qui se passe à chaque image (environ 60 par seconde) : animation fluide, lampe torche orientée par la souris, smilers qui poursuivent le joueur dans le noir.",
    notes: "Le modèle reçoit seulement un temps écoulé (dt) et une cible en coordonnées de cases : il ne dépend ni de Qt ni de la fréquence d'affichage.",
    code: `sequenceDiagram
  actor J as Joueur
  participant E as EcranJeu
  participant V as VueJeu
  participant P as Partie
  participant N as Niveau
  participant S as Smiler
  participant L as Lampe

  J->>E: bouge la souris
  E->>E: mouseMoveEvent(e)
  E->>V: versCases(e.pos())
  V-->>E: cible (Vecteur)
  E->>P: viser(cible)
  P->>N: orienterLampe(cible)
  N->>L: orienterVers(cible, position du joueur)

  loop toutes les 16 ms (QTimer)
    E->>E: onTic()
    opt une flèche est maintenue
      E->>P: jouer(direction)
    end
    E->>P: mettreAJour(dt)
    P->>N: mettreAJour(dt)
    N->>N: joueur et caisses avancent vers leur case
    opt joueurDansLeNoir()
      loop chaque smiler vivant
        N->>N: prochaineCaseVers(smiler, joueur)
        N->>S: poursuivre(centre de cette case, dt)
      end
    end
    loop chaque smiler vivant
      N->>L: couvre(joueur, smiler)
      alt dans le faisceau et pas caché par un mur
        N->>S: exposer(dt)
        Note over S: disparaît après 0,6 s d'exposition
      else hors du faisceau
        N->>S: reposer(dt)
      end
    end
    P->>N: joueurTouche()
    Note over P: si true : etat = PERDUE
    E->>E: update()
    E->>V: dessiner(peintre, partie) dans paintEvent
  end`
  },
  {
    id: "sequence-chargement",
    groupe: "Autres diagrammes",
    titre: "Séquence - charger un niveau",
    description: "Choix d'un niveau, lecture du fichier texte, validation et gestion d'erreur sans plantage.",
    notes: "Un fichier absent ou invalide ne fait jamais planter le jeu : ChargeurNiveau lance une ErreurNiveau, FenetrePrincipale l'attrape et affiche le message.",
    code: `sequenceDiagram
  actor J as Joueur
  participant C as EcranChoixNiveau
  participant F as FenetrePrincipale
  participant G as Progression
  participant O as ModeNormal
  participant L as ChargeurNiveau
  participant E as EcranJeu

  J->>C: clique sur le niveau 3
  C->>F: onNiveauChoisi(3)
  F->>G: estDebloque(3)
  alt niveau verrouillé
    G-->>F: false
    F-->>C: message "niveau verrouillé"
  else débloqué
    F->>O: niveau(3)
    O->>L: charger(3)
    L->>L: lire niveaux/niveau03.txt
    L->>L: valider(lignes)
    alt fichier absent ou invalide
      L-->>F: lance ErreurNiveau(message)
      F-->>C: affiche le message, on reste sur l'écran
    else valide
      L-->>O: Niveau
      O-->>F: Niveau
      F->>E: nouvelle Partie(niveau, annulationsMax)
      F->>F: pile.setCurrentWidget(ecranJeu)
    end
  end`
  },
  {
    id: "etats-partie",
    groupe: "Autres diagrammes",
    titre: "États d'une partie",
    description: "Cycle de vie d'une instance de Partie (valeurs de l'énumération EtatPartie).",
    notes: "La victoire n'est détectée qu'une fois : en état GAGNEE, jouer() et annuler() renvoient false. La pause est gérée par l'interface (navigation) : le minuteur est arrêté, donc mettreAJour() n'est plus appelé.",
    code: `stateDiagram-v2
  direction LR
  [*] --> EN_COURS : niveau chargé
  EN_COURS --> EN_COURS : jouer() / mettreAJour() / annuler() / recommencer()
  EN_COURS --> GAGNEE : estResolu()
  EN_COURS --> PERDUE : touché par un smiler ou temps écoulé (bonus)
  PERDUE --> EN_COURS : annuler() ou recommencer()
  GAGNEE --> [*] : niveau suivant ou menu

  note right of GAGNEE
    jouer() et annuler()
    renvoient false
  end note`
  },
  {
    id: "etats-smiler",
    groupe: "Autres diagrammes",
    titre: "États d'un smiler (bonus)",
    description: "Comportement d'un smiler, décidé par le binôme : il vit dans le noir, approche très lentement quand le joueur y entre, disparaît sous la lampe torche.",
    notes: "Valeurs proposées (à régler en jouant) : vitesse 0,45 case par seconde, 0,6 s d'exposition pour disparaître, contact à moins d'une demi-case.",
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
  Poursuite --> [*] : touche le joueur (partie perdue)
  Disparu --> [*]

  note right of Poursuite
    avance très lentement vers le joueur,
    uniquement sur les cases sombres
  end note`
  },
  {
    id: "navigation",
    groupe: "Autres diagrammes",
    titre: "Navigation entre écrans",
    description: "Reprend les maquettes papier (menu, choix de niveau, pause). Chaque état = un widget Qt de la pile de FenetrePrincipale. Voir l'onglet Écrans pour les maquettes numériques.",
    notes: "Le code de niveau (suggestion du sujet) permet de reprendre directement au dernier niveau réussi.",
    code: `stateDiagram-v2
  direction LR
  [*] --> Menu
  Menu --> ChoixMode : Jouer
  Menu --> CodeNiveau : Code niveau
  CodeNiveau --> Jeu : code valide
  CodeNiveau --> Menu : Annuler
  Menu --> Parametres
  Parametres --> Menu : Retour
  Menu --> Aide
  Aide --> Menu : Retour
  Menu --> Credits
  Credits --> Menu : Retour
  Menu --> Scores
  Scores --> Menu : Retour

  ChoixMode --> ChoixNiveau : Normal
  ChoixMode --> Jeu : Infini (bonus)
  ChoixMode --> Editeur : Custom (bonus)
  ChoixNiveau --> ChoixMode : Précédent
  ChoixNiveau --> Jeu : niveau débloqué
  Editeur --> Jeu : tester

  Jeu --> Pause : Échap / bouton Pause
  Pause --> Jeu : Reprendre
  Pause --> Menu : Quitter
  Jeu --> Fin : niveau réussi ou perdu
  Fin --> Jeu : Suivant / Rejouer / Annuler
  Fin --> Scores : enregistrer son nom
  Fin --> Menu : Menu
  Menu --> [*] : Quitter`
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
