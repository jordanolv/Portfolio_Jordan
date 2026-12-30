export const profile = {
  firstName: "Jordan",
  lastName: "Olivier",
  role: "Développeur Full Stack",
  intro:
    "Diplômé du titre Expert en développement logiciel (Bac+5) après 3 ans d'alternance chez Wisebuilding, je conçois et développe des applications web de bout en bout.",
  status: "Recherche un CDI · ouvert à d'autres opportunités",
  statusShort: "Recherche un CDI",
  location: "Beauvais · Paris & alentours · Remote",
  locationShort: "Beauvais · Paris · Remote",
  email: "jordanolv.pro@gmail.com",
  linkedin: "https://www.linkedin.com/in/jordanolv",
  github: "https://github.com/jordanolv",
  cv: "/cv.pdf",
  domain: "jordanolv.dev",
};

export const stack = [
  "Vue",
  "Nuxt",
  "TypeScript",
  "Node.js",
  "NestJS",
  "Symfony",
  "PHP",
  "PostgreSQL",
  "MongoDB",
  "Docker",
];

export interface Step {
  period: string;
  title: string;
  place?: string;
  text?: string;
  /** Diplôme obtenu pendant cette étape, mis en avant à part */
  degree?: { title: string; place: string };
}

export const parcours: Step[] = [
  {
    period: "2023 — 2026",
    title: "Analyste / Développeur Full Stack",
    place: "Wisebuilding · alternance",
    text: "Migration du legacy vers des microservices NestJS sur AWS Lambda, intégrations API avec des GMAO, tests et refactoring de Smartnance (Symfony), interface Vue / TypeScript.",
    degree: {
      title: "Expert en développement logiciel",
      place: "Ynov Campus Lyon · Bachelor 3 puis Mastère · Bac+5, RNCP niveau 7",
    },
  },
  {
    period: "2022 — 2023",
    title: "Développeur Web / Web Mobile",
    place: "CCI de Lyon",
    text: "Formation d'un an au développement web et mobile.",
    degree: {
      title: "Développeur Web et Web Mobile",
      place: "CCI de Lyon · Titre professionnel · Bac+2, RNCP niveau 5",
    },
  },
  {
    period: "2022",
    title: "IFPA Formation",
    text: "Technique et découverte en informatique.",
  },
  {
    period: "Depuis 2020",
    title: "Autodidacte",
    text: "Premiers pas sur le Site du Zéro / OpenClassrooms, puis apprentissage par projets.",
  },
];

export interface LegalSection {
  title: string;
  lines: string[];
  link?: { label: string; href: string };
}

/**
 * Mentions légales : uniquement des informations vérifiées (identité du site,
 * contact, hébergement constaté dans la CI GitHub Pages). Ne rien ajouter sans
 * validation de Jordan (statut, adresse, SIRET éventuel…).
 */
export const legal: LegalSection[] = [
  {
    title: "Éditeur du site",
    lines: [`${profile.firstName} ${profile.lastName}`, "Site personnel (portfolio)"],
    link: { label: profile.email, href: `mailto:${profile.email}` },
  },
  {
    title: "Directeur de la publication",
    lines: [`${profile.firstName} ${profile.lastName}`],
  },
  {
    title: "Hébergement",
    lines: [
      "GitHub Pages, service de GitHub, Inc.",
      "88 Colin P. Kelly Jr. St., San Francisco, CA 94107, États-Unis",
    ],
    link: { label: "github.com", href: "https://github.com" },
  },
];
