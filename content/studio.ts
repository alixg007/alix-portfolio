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

/* ───────── Les trois espaces ───────── */

export type SpaceId = "bureau" | "salon" | "kitchenette";

export const spaces: { id: SpaceId; name: string; role: string }[] = [
  { id: "bureau", name: "Le bureau", role: "le travail" },
  { id: "salon", name: "Le salon", role: "la personnalité" },
  {
    id: "kitchenette",
    name: "La kitchenette « Ce qui mijote »",
    role: "ce que je cherche, mes projets en cours, et un mot des visiteurs",
  },
];

/* ───────── Les objets cliquables (dans l'ordre de l'inventaire) ───────── */

export type StudioObject = {
  id: string;
  space: SpaceId;
  /** Nom de l'objet (étiquette dans le studio) */
  name: string;
  /** Nom court, dans la colonne de l'inventaire */
  short: string;
  /** Titre de la fenêtre */
  title: string;
};

export const objects: StudioObject[] = [
  { id: "double-ecran", space: "bureau", name: "Double écran", short: "Double écran", title: "Une alternance chez Orange" },
  { id: "camera", space: "bureau", name: "Caméra sur trépied", short: "Caméra", title: "Vidéos et évènements" },
  { id: "manuscrit", space: "bureau", name: "Manuscrit et lampe", short: "Manuscrit", title: "IA et communication interne" },
  { id: "casier", space: "bureau", name: "Casier connecté", short: "Casier", title: "Projet start-up de Master" },
  { id: "diplomes", space: "bureau", name: "Diplômes encadrés", short: "Diplômes", title: "Diplômes et Certifications" },
  { id: "liege", space: "bureau", name: "Tableau de liège", short: "Liège", title: "Compétences et inspirations" },
  { id: "imprimante", space: "bureau", name: "Imprimante", short: "Imprimante", title: "Version papier" },
  { id: "vinyles", space: "salon", name: "Meuble à vinyles", short: "Vinyles", title: "Musique" },
  { id: "boule", space: "salon", name: "Boule à facettes", short: "Boule", title: "Humeur du moment" },
  { id: "projecteur", space: "salon", name: "Vidéoprojecteur", short: "Projecteur", title: "Cinéma" },
  { id: "valise", space: "salon", name: "Valise", short: "Valise", title: "Voyages" },
  { id: "table", space: "salon", name: "Table du salon", short: "Table", title: "Hobbies" },
  { id: "casserole", space: "kitchenette", name: "Casserole", short: "Casserole", title: "Ça mijote" },
  { id: "four", space: "kitchenette", name: "Four", short: "Four", title: "Au four" },
  { id: "frigo", space: "kitchenette", name: "Frigo", short: "Frigo", title: "Laissez un aimant" },
];

/** Le mug : pas de clic, il situe d'un coup d'œil */
export const mug = { name: "Mug", label: "Orange Business · 2024-2026" };

/** Fenêtre d'attente des objets du salon et de la kitchenette */
export const soon = "Bientôt";

/* ───────── Le bureau : contenu des fenêtres ───────── */

export const doubleEcran = {
  fileName: "mes_missions.txt",
  paragraphs: [
    "Deux ans d'alternance en communication chez Orange. J'étais autonome sur la communication interne, les contenus, les vidéos et les événements de la région Auvergne Rhône-Alpes, mon équipe étant à Marseille.",
    "J'ai couvert beaucoup d'événements en photo et en vidéo. Ce que j'y préférais : les coulisses, les métiers de l'ombre et le contact humain.",
  ],
  figures: [
    { value: "450+", label: "personnes en convention" },
    { value: "50+", label: "managers en séminaire" },
  ],
  tags: ["Communication interne", "Contenus", "Vidéo", "Événements clients", "Séminaires", "Site intranet RSE"],
  recommendationsLabel: "recommandations",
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

export const camera = {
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
};
