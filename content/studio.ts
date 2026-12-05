/**
 * Tous les textes du studio, repris mot pour mot de docs/contenu-studio.md.
 * Pour modifier un texte du site, il suffit d'éditer ce fichier.
 * [À COMPLÉTER] = contenu à venir (ne rien inventer) : le site fonctionne sans.
 */

/* ───────── Présentation (visible dès l'arrivée) ───────── */

export const presentation = {
  hello: "Bonjour, moi c'est Alix.",
  text: "Diplômée d'un MBA en communication digitale, deux ans chez Orange et des goûts musicaux de 70 ans. J'aime observer, relier les idées et leur donner une forme qui donne envie de s'y attarder. Je cherche un poste en communication ou en gestion de projet à Lyon.",
  // Seule sur sa ligne, un peu séparée du reste
  invitation: "Faites comme chez vous, cliquez partout.",
};

/* ───────── Le studio : une seule image pour tout le diorama ───────── */

/**
 * Réglage des zones cliquables :
 * - true : les zones sont visibles (contour en pointillés + étiquette). Pratique pour vérifier
 *   qu'elles tombent bien sur les objets dessinés ;
 * - false : les zones sont invisibles par-dessus les objets ; un contour et l'étiquette
 *   apparaissent seulement au survol de la souris et au focus clavier.
 */
export const studioSettings = {
  showZones: true,
};

/**
 * L'image du studio entier (bureau, salon, kitchenette), exportée de Spline.
 * Les deux versions ont exactement la même taille et se superposent :
 * - jour : affichée par défaut ;
 * - soirée : apparaît en fondu quand on clique sur la boule à facettes.
 * Les fichiers sont dans public/studio/ (importés dans components/studio/Scene.tsx).
 */
export const studioImage = {
  width: 1448,
  height: 890,
  alt: "Le studio d'Alix vu en coupe, comme une maison de poupée. À gauche, le bureau : un casier bleu, un tableau de liège, des diplômes encadrés, un bureau avec une lampe, un ordinateur portable, une imprimante, un mug vert et un appareil photo sur trépied. Au centre, le salon : une boule à facettes, une toile de projection, un meuble à vinyles jaune, une table basse et un canapé où Alix lit un livre. À droite, la kitchenette : un frigo, une cuisinière avec une casserole sur le feu, un four allumé, des placards verts, et une valise ouverte près d'un miroir.",
};

/** Une zone en % de l'image entière : gauche, haut, largeur, hauteur (de 0 à 100) */
export type Zone = { left: number; top: number; width: number; height: number };

export type SpaceId = "bureau" | "salon" | "kitchenette";

export type Space = {
  id: SpaceId;
  name: string;
  role: string;
  /** Emplacement de la petite étiquette du nom, en % de l'image entière */
  label: { left: number; top: number };
  /** Sur téléphone, le défilement « s'aimante » ici (en % de la largeur de l'image) */
  snap: number;
};

export const spaces: Space[] = [
  {
    id: "bureau",
    name: "Le bureau",
    role: "le travail",
    label: { left: 4, top: 15 },
    snap: 0,
  },
  {
    id: "salon",
    name: "Le salon",
    role: "la personnalité",
    label: { left: 36, top: 7 },
    snap: 31,
  },
  {
    id: "kitchenette",
    name: "La kitchenette « Ce qui mijote »",
    role: "ce que je cherche, mes projets en cours, et un mot des visiteurs",
    label: { left: 60, top: 2 },
    snap: 57,
  },
];

/* ───────── Les objets cliquables (dans l'ordre de l'inventaire) ───────── */

export type StudioObject = {
  id: string;
  space: SpaceId;
  /** Nom de l'objet */
  name: string;
  /** Nom court : étiquette dans le studio et dans l'inventaire */
  short: string;
  /** Titre de la fenêtre */
  title: string;
  /** Zone cliquable, en % de l'image entière (tableau de docs/brief-portfolio.md) */
  zone: Zone;
};

export const objects: StudioObject[] = [
  { id: "double-ecran", space: "bureau", name: "Ordinateur portable", short: "Ordinateur portable", title: "Une alternance chez Orange", zone: { left: 20.6, top: 47.2, width: 5.5, height: 8.4 } },
  { id: "camera", space: "bureau", name: "Appareil photo sur trépied", short: "Appareil photo", title: "Vidéos et évènements", zone: { left: 29.4, top: 45.5, width: 5.2, height: 20.8 } },
  { id: "manuscrit", space: "bureau", name: "Manuscrit et lampe", short: "Manuscrit", title: "IA et communication interne", zone: { left: 15.7, top: 45.8, width: 5.8, height: 11.2 } },
  { id: "casier", space: "bureau", name: "Casier connecté", short: "Casier", title: "Projet start-up de Master", zone: { left: 7.5, top: 33.5, width: 7.7, height: 37 } },
  { id: "diplomes", space: "bureau", name: "Diplômes encadrés", short: "Diplômes", title: "Diplômes et Certifications", zone: { left: 23.5, top: 29.4, width: 9, height: 13.8 } },
  { id: "liege", space: "bureau", name: "Tableau de liège", short: "Liège", title: "Compétences et inspirations", zone: { left: 15.7, top: 33.5, width: 6.9, height: 11.7 } },
  { id: "imprimante", space: "bureau", name: "Imprimante", short: "Imprimante", title: "Version papier", zone: { left: 25.7, top: 46.6, width: 3.7, height: 5.3 } },
  { id: "vinyles", space: "salon", name: "Meuble à vinyles", short: "Vinyles", title: "Musique", zone: { left: 34.2, top: 38.8, width: 18.6, height: 23.6 } },
  { id: "boule", space: "salon", name: "Boule à facettes", short: "Boule", title: "Humeur du moment", zone: { left: 31.8, top: 23, width: 3.8, height: 6.4 } },
  { id: "projecteur", space: "salon", name: "Vidéoprojecteur", short: "Projecteur", title: "Cinéma", zone: { left: 35.6, top: 18.5, width: 16.9, height: 20.2 } },
  { id: "valise", space: "salon", name: "Valise", short: "Valise", title: "Voyages", zone: { left: 78, top: 48.1, width: 11.2, height: 16.5 } },
  { id: "table", space: "salon", name: "Table du salon", short: "Table", title: "Hobbies", zone: { left: 41.4, top: 59, width: 15.5, height: 12.4 } },
  { id: "casserole", space: "kitchenette", name: "Casserole", short: "Casserole", title: "Ça mijote", zone: { left: 69.6, top: 29.4, width: 3.7, height: 6.7 } },
  { id: "four", space: "kitchenette", name: "Four", short: "Four", title: "Au four", zone: { left: 70.4, top: 39.1, width: 5.4, height: 9 } },
  { id: "frigo", space: "kitchenette", name: "Frigo", short: "Frigo", title: "Laissez un aimant", zone: { left: 58.8, top: 23.6, width: 8.5, height: 30.1 } },
];

/**
 * Pour plus tard : des objets de premier plan (images PNG détourées) qui glissent un peu plus vite
 * que le décor pendant le défilement (parallaxe), coupé si prefers-reduced-motion.
 * `depth` : 0 = ne bouge pas, 0.1 = léger décalage. Vide pour l'instant.
 */
export const foreground: { src: string; zone: Zone; depth: number }[] = [];

/** Le mug : pas de clic, il situe d'un coup d'œil */
export const mug = {
  name: "Mug",
  label: "Orange Business · 2024-2026",
  zone: { left: 27.3, top: 50.5, width: 2.4, height: 4.2 } as Zone,
};


/* ───────── Le bureau : contenu des fenêtres ───────── */

export const ordinateur = {
  tabs: { missions: "Mes missions", recommendations: "Recommandations" },
  paragraphs: [
    "Deux ans d'alternance en communication chez Orange. J'étais autonome sur la communication interne, les contenus, les vidéos et les événements de la région Auvergne Rhône-Alpes, mon équipe étant à Marseille.",
    "J'ai couvert beaucoup d'événements en photo et en vidéo. Ce que j'y préférais : les coulisses, les métiers de l'ombre et le contact humain.",
  ],
  figures: [
    { value: "450+", label: "personnes en convention" },
    { value: "50+", label: "managers en séminaire" },
  ],
  tags: ["Communication interne", "Contenus", "Vidéo", "Événements clients", "Séminaires", "Site intranet RSE"],
  recommendationsLabel: "recommandation",
  recommendations: [
    {
      quote:
        "Sérieuse, rigoureuse et investie, elle s'est distinguée par sa capacité d'adaptation, son sens du collectif et ses qualités relationnelles.",
      author: "Sophie H., ma tutrice",
    },
    {
      quote:
        "Elle a su mettre à profit sa connaissance des différents médias pour rédiger des contenus ou proposer des vidéos de qualité.",
      author: "Frédérique M.",
    },
  ],
};

export const appareilPhoto = {
  // url: null tant que le lien n'est pas fourni
  videos: [
    { label: "Club DRH", full: "Club DRH · Ce que veulent les jeunes", url: null as string | null, missing: "[À COMPLÉTER : lien]" },
    { label: "Interviews", full: "Interviews", url: null as string | null, missing: "[À COMPLÉTER : liens]" },
    { label: "Aftermovies", full: "Aftermovies", url: null as string | null, missing: "[À COMPLÉTER : liens]" },
  ],
};

export const manuscrit = {
  intro: "Je me sers de l'IA très souvent pour gagner du temps, automatiser ce qui peut l'être et apprendre ce que je ne savais pas faire (du code par exemple).",
  introBold: "Mais je ne laisse jamais le dernier mot à l'IA. Ni le premier, d'ailleurs.",
  subjectLabel: "Sujet de mon mémoire :",
  subject:
    "Comment passer d'un usage spontané de l'IA générative à un vrai levier, piloté, pour une équipe de communication interne ?",
  answersLabel: "Mes 3 réponses",
  answers: [
    { title: "En sécurisant les usages", detail: "protocole d'usage, architecture des outils" },
    { title: "En développant les compétences", detail: "bibliothèque de prompts testés et partagés, formation sur cas réels" },
    { title: "En ancrant les pratiques", detail: "rituel mensuel, reporting semestriel" },
  ],
  bottomLine: "Formée par la neurolinguiste Sonia Vignon-Riocreux · Preuve : ce site, construit avec Claude",
};

export const casier = {
  name: "Keeply'on",
  intro: ", une laverie connectée dans les salles de sport. Construite à quatre, en six mois, de l'idée au pitch.",
  lockerLabel: "Casier n° 07 · le pitch",
  slides: [
    { src: "/keeply/s1.jpg", kind: "Couverture", caption: "Le logo : un K qui est aussi un T-shirt, une trace d'eau et une touche d'énergie." },
    { src: "/keeply/s10.jpg", kind: "La solution", caption: "La solution : déposez, on lave, c'est propre en 24 h." },
    { src: "/keeply/s11.jpg", kind: "Parcours complet", caption: "Le parcours du linge, du casier au vélo cargo." },
    { src: "/keeply/s19.jpg", kind: "Modèle de revenu", caption: "Deux abonnements, 15 € et 20 € par mois, zéro investissement pour les salles." },
    { src: "/keeply/s23.jpg", kind: "Go to market", caption: "Le lancement en trois temps : salles partenaires, activation, fidélisation." },
  ],
  roleLabel: "Étiquette · mon rôle",
  role: "Sur tous les fronts, comme toute l'équipe. Mais surtout : ",
  roleBold: "coordonner et tenir les deadlines.",
  keptLabel: "Plié, rangé, retenu",
  kept: "« Avec un peu de volonté, tout est possible. »",
};

export const diplomes = {
  items: [
    { years: "2024-2026", school: "MBway, en alternance", title: "MBA Stratégie marketing et communication digitale", detail: null },
    { years: "2021-2024", school: "Université Jean Moulin Lyon 3", title: "Licence LEA anglais-espagnol", detail: "avec du russe en option" },
    { years: "2021", school: null, title: "Baccalauréat", detail: "option histoire de l'art, section européenne espagnol" },
  ],
  languagesLabel: "Langues",
  languages: ["Français", "Anglais (TOEIC 965)", "Espagnol (B2)", "Russe (A2)"],
};

export const liege = {
  skillsLabel: "Ce que je sais faire",
  skills: ["Communication interne", "Création de contenus", "Vidéo", "Événementiel", "IA générative", "Gestion de projet"],
  tools: ["Canva", "PlayPlay", "CapCut"],
  inspirationsLabel: "Ce qui m'inspire",
  // url: null tant que le lien n'est pas fourni
  inspirations: [
    { label: "Small Talk", url: null as string | null },
    { label: "David Castello-Lopes", url: null as string | null },
    { label: "Les chroniques de France Inter", url: null as string | null },
    { label: "Mon Pinterest", url: null as string | null },
  ],
  sitesLabel: "Mes sites du moment",
  sitesMissing: "[À COMPLÉTER : 2 sites]",
  linkMissing: "[À COMPLÉTER : lien]",
};

export const cv = {
  file: "/cv/CV_Alix_Gruel_site.pdf",
  preview: "/cv/apercu.jpg",
};

export const imprimante = {
  text: "Vous préférez le format classique ? Voici mon CV.",
  button: "Télécharger le CV (PDF)",
  updated: "Mis à jour en décembre 2026",
};

/* ───────── Le salon : contenu des fenêtres ───────── */

export const spotifyPlaylist = {
  url: "https://open.spotify.com/playlist/1Y4iiDPp0FVOo4oxAu2mVS",
  // Lecteur officiel, affiché seulement quand on lance la platine (jamais de lecture automatique)
  embed: "https://open.spotify.com/embed/playlist/1Y4iiDPp0FVOo4oxAu2mVS",
};

export type FigureGroup = "mj" | "beatles" | "fm";

export const vinyles = {
  hint: "Touchez une figurine… ou lancez la platine.",
  // De gauche à droite sur le dessus du meuble
  figures: [
    { name: "Michael", full: "Michael Jackson", group: "mj" as FigureGroup },
    { name: "Paul", full: "Paul McCartney", group: "beatles" as FigureGroup },
    { name: "John", full: "John Lennon", group: "beatles" as FigureGroup },
    { name: "George", full: "George Harrison", group: "beatles" as FigureGroup },
    { name: "Ringo", full: "Ringo Starr", group: "beatles" as FigureGroup },
    { name: "Fleetwood Mac", full: "Fleetwood Mac", group: "fm" as FigureGroup },
  ],
  // `lit` : les figurines qui s'allument ensemble ; url : null tant que le lien du titre manque
  groups: {
    mj: { title: "Michael Jackson & Paul McCartney · notre duo préféré", song: "The Girl Is Mine", lit: [0, 1], url: null as string | null },
    beatles: { title: "The Beatles · mon préféré", song: "And Your Bird Can Sing", lit: [1, 2, 3, 4], url: null as string | null },
    fm: { title: "Fleetwood Mac · mon préféré", song: "Future Games", lit: [5], url: null as string | null },
  },
  listen: "▶ L'écouter sur Spotify",
  listenMissing: "[À COMPLÉTER : lien du titre]",
  play: "Lancer la playlist du site",
  stop: "Arrêter la playlist",
  playerTitle: "Lecteur Spotify : la playlist du site",
};

export const boule = {
  tracks: [
    { title: "I Love the Nightlife", artist: "Alicia Bridges" },
    { title: "Coming Up", artist: "Paul McCartney" },
    { title: "Celebrate the World", artist: "Womack & Womack" },
  ],
  updatedBefore: "Humeur mise à jour le ",
  updatedDate: "[À COMPLÉTER : date]",
  updatedAfter: " · elle change au fil des semaines",
  lightsOn: "Rallumer la lumière",
};

export const projecteur = {
  label: "À l'affiche ce soir",
  films: [
    "La Ligne verte",
    "Le Photographe de Mauthausen",
    "Inglourious Basterds",
    "Le Pianiste",
    "Interstellar",
    "Treize vies",
    "Rain Man",
    "Good Will Hunting",
    "Cocktail",
    "L'Éveil",
    "Millénium",
    "Seven",
    "Stand by Me",
    "Parasite",
  ],
};

export const valise = {
  tabs: [
    { name: "Vietnam", photos: "[À COMPLÉTER : photos]", text: "Ce que le Vietnam m'a apporté : [À COMPLÉTER]" },
    { name: "Amsterdam", photos: "[À COMPLÉTER : photos]", text: null },
    { name: "Montagne", photos: "[À COMPLÉTER : photos]", text: null },
    { name: "Randonnée", photos: "[À COMPLÉTER : photos]", text: null },
  ],
};

export const table = {
  rummikub: "Rummikub",
  books: [
    { title: "Kilomètre zéro", author: "Maud Ankaoua", note: "En cours" },
    { title: "Sapiens", author: "Yuval Noah Harari", note: null },
  ],
  phone: {
    from: "Mamie · maintenant",
    message: "Lasagnes dimanche midi avec papy ? Et tu regarderas ma wifi 😘",
  },
  others: ["Mots mêlés et crayons", "Plante", "Tisane et bougie", "Plan de Lyon froissé"],
};

/* ───────── La kitchenette : contenu des fenêtres ───────── */

export const casserole = {
  label: "Ce que je cherche · cochez pour monter le plat",
  items: [
    "Être sur plusieurs projets à la fois",
    "Une équipe qui fait confiance et laisse de la liberté",
    "De la créativité, un univers stimulant",
    "Du contact humain, des rencontres",
  ],
  dish: "Le plat à gratin de mamie",
  // Les couches montent dans cet ordre, une par case cochée
  layers: ["Sauce tomate", "Béchamel", "Pâte", "Gruyère et sa petite feuille de basilic"],
  empty: "Le plat est vide pour l'instant.",
  remaining: (n: number) => `${n} couche${n > 1 ? "s" : ""} avant de passer à table`,
  done: "On passe à table ?",
  doneButton: "Discutons",
  bottomLine: "Postes visés : communication, com digitale, chef de projet, événementiel, marque employeur · Lyon et sa région",
};

export const four = {
  intro: "Ce qui cuit en ce moment, et ce qui attend son tour.",
  timer: "Minuteur · [À COMPLÉTER : date]",
  // doneness : 0 = cru, 1 = doré. url : quand le projet est terminé, il sort du four et gagne son lien
  dishes: [
    { name: "Ce site", status: "Presque cuit", doneness: 0.85, url: null as string | null },
    { name: "Automatisation", status: "Bientôt", doneness: 0.1, url: null as string | null },
    { name: "Dashboard", status: "Bientôt", doneness: 0.1, url: null as string | null },
  ],
};

export const frigo = {
  magnets: [
    { short: "Lasagnes", label: "On se fait un repas ?", color: "#e0644f" },
    { short: "Vinyle", label: "J'ai aimé la playlist", color: "#1d1d1f" },
    { short: "Ticket", label: "Rendez-vous à Lyon", color: "#d9a441" },
    { short: "Trèfle", label: "Bonne chance !", color: "#2f7d4f" },
    { short: "Carte postale", label: "Merci pour la visite", color: "#266d9d" },
    { short: "Café", label: "On en reparle ?", color: "#7a4a2a" },
  ],
  counter: (n: number) => `${n} aimant${n > 1 ? "s" : ""} laissé${n > 1 ? "s" : ""} par les visiteurs. À vous !`,
  chooseLabel: "Choisissez un aimant à coller sur la porte",
  dragHint: "Faites glisser les aimants pour les déplacer.",
  moveHelp: "Faites-le glisser, ou utilisez les flèches du clavier pour le déplacer.",
};

/* ───────── Contact : la machine à écrire ───────── */

export const contact = {
  objectName: "Machine à écrire",
  title: "Discutons !",
  text: "Pour parler d'un poste, d'un projet ou de votre musique du moment.",
  // L'adresse n'est jamais affichée : seulement le bouton
  emailButton: "Écrire un e-mail",
  email: "alix.gruel07@gmail.com",
  linkedinLabel: "LinkedIn",
  linkedinUrl: "https://www.linkedin.com/in/alix-gruel",
  cvLabel: "Mon CV (PDF)",
};

/* ───────── Petits textes de l'interface ───────── */

export const ui = {
  close: "Fermer",
  previous: "← Objet précédent",
  next: "Objet suivant →",
  inventory: "Inventaire",
  inventoryUp: "Objets précédents",
  inventoryDown: "Objets suivants",
  studio: "Le studio",
  swipeHint: "Glissez pour visiter",
};
