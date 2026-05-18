import { photos, videos, type PhotoKey, type VideoKey } from "@/lib/media";

export type EventCategory =
  | "Gala & soirée"
  | "Vente solidaire"
  | "Stand & forum"
  | "Maraude exceptionnelle"
  | "Voyage humanitaire"
  | "Sensibilisation";

export type EventStatus = "upcoming" | "past";

export type EventItem = {
  slug: string;
  title: string;
  category: EventCategory;
  status: EventStatus;
  /** Date affichable, ex: "29 septembre 2024" */
  date: string;
  /** ISO pour tri et schema.org */
  isoDate: string;
  endIsoDate?: string;
  /** Lieu humain, ex: "Vénissieux — Salle municipale" */
  location: string;
  /** Phrase courte pour les cartes */
  summary: string;
  /** Description longue, plusieurs paragraphes */
  description: string[];
  cover: PhotoKey;
  gallery?: PhotoKey[];
  video?: { key: VideoKey; poster: PhotoKey; caption?: string };
  /** CTA principal — billetterie, infos, RSVP */
  cta?: { label: string; href: string };
  /** Indicateurs chiffrés (pour événements passés) */
  outcomes?: { value: string; label: string }[];
};

export const EVENTS: EventItem[] = [
  // ─── À VENIR ─────────────────────────────────────────────
  {
    slug: "voyage-humanitaire-octobre-2026",
    title: "Voyage humanitaire — Sénégal automne 2026",
    category: "Voyage humanitaire",
    status: "upcoming",
    date: "Octobre 2026 · 2 semaines",
    isoDate: "2026-10-04T00:00:00+02:00",
    endIsoDate: "2026-10-18T23:59:00+02:00",
    location: "Sénégal — Tambacounda, Diawara, Kounghany",
    summary:
      "Deux semaines de mission terrain. Distribution, supervision de chantier, suivi médical.",
    description: [
      "Le voyage humanitaire d'automne emmène une équipe d'une dizaine de bénévoles au Sénégal pendant deux semaines. Au programme : supervision de la phase 2 du chantier de l'école de Diawara, distribution alimentaire dans plusieurs villages, suivi de l'échographe livré à Kounghany, et identification de nouveaux besoins.",
      "Candidatures ouvertes jusqu'à fin juin 2026. Deux réunions préparatoires obligatoires en septembre. Frais partiellement pris en charge selon le profil — nous écrire pour les modalités.",
    ],
    cover: "villageGroup",
    gallery: ["villageGroup", "selfieGroup", "imamSenegal", "trioField"],
    cta: { label: "Postuler à la mission", href: "/benevolat" },
  },

  // ─── PASSÉS ──────────────────────────────────────────────
  {
    slug: "ramadan-solidaire-2026",
    title: "Ramadan solidaire 2026",
    category: "Maraude exceptionnelle",
    status: "past",
    date: "Du 17 février au 18 mars 2026",
    isoDate: "2026-02-17T18:00:00+01:00",
    endIsoDate: "2026-03-18T22:00:00+01:00",
    location: "Lyon, Vénissieux & Sénégal",
    summary:
      "Trente nuits de distributions renforcées en France et au Sénégal.",
    description: [
      "Pendant tout le mois de Ramadan, l'association est passée en régime renforcé. Six soirs par semaine à Lyon : repas chauds servis à l'iftar, colis renforcés livrés en début de mois. En parallèle, des distributions ciblées dans plusieurs villages au Sénégal.",
      "Une logistique exceptionnelle, portée par une centaine de bénévoles sur les deux continents.",
    ],
    cover: "trioField",
    gallery: ["trioField", "villageGroup", "maraudePrep", "maraudeBags"],
    outcomes: [
      { value: "TODO", label: "colis distribués" },
      { value: "TODO", label: "bénévoles mobilisés" },
      { value: "TODO", label: "villages servis au Sénégal" },
    ],
  },
  {
    slug: "gala-annuel-2026",
    title: "Gala annuel — 5 ans de La Terre des Lions",
    category: "Gala & soirée",
    status: "past",
    date: "Samedi 14 mars 2026 · 19h",
    isoDate: "2026-03-14T19:00:00+01:00",
    endIsoDate: "2026-03-14T23:30:00+01:00",
    location: "Lyon — Salle des Voûtes",
    summary:
      "Cinq ans de l'association — soirée de gala, dîner sénégalais, ventes aux enchères solidaires.",
    description: [
      "Cinq ans après la première maraude, l'association a fêté ses cinq années de terrain. Une soirée de gala ouverte à tous : donateurs, bénévoles, partenaires, sympathisants, familles.",
      "Au programme : dîner aux saveurs sénégalaises préparé avec nos partenaires d'ASAPO, projection du film manifeste, prise de parole des fondateurs, vente aux enchères solidaire d'œuvres offertes par des artistes locaux. Les fonds récoltés ce soir-là ont été fléchés vers la phase 2 de l'école de Diawara.",
    ],
    cover: "galaTeam",
    gallery: ["galaTeam", "foundersTuxedo", "trioField"],
    video: { key: "galaTable", poster: "galaTeam", caption: "Soirée du gala 2026." },
    outcomes: [
      { value: "TODO", label: "invités présents" },
      { value: "TODO", label: "récoltés sur la soirée" },
      { value: "TODO", label: "fléchés vers Diawara" },
    ],
  },
  {
    slug: "vente-specialites-senegalaises-2024",
    title: "Vente solidaire — Spécialités sénégalaises",
    category: "Vente solidaire",
    status: "past",
    date: "29 septembre 2024 · 13h–19h",
    isoDate: "2024-09-29T13:00:00+02:00",
    location: "Vénissieux — Marché solidaire",
    summary:
      "Pastels, bissap, donuts maison. Tous les fonds reversés au voyage humanitaire d'octobre.",
    description: [
      "En partenariat avec l'association ASAPO, nous avons tenu un stand de spécialités sénégalaises sur le marché solidaire de Vénissieux : pastels (3€), bissap (2,50€), et donuts maison. Une belle occasion de faire goûter une autre cuisine, et de financer concrètement notre mission humanitaire d'octobre.",
      "Bilan : journée complète, équipe bénévole de 8 personnes, et un soutien financier direct au voyage humanitaire qui a démarré une semaine plus tard.",
    ],
    cover: "standGourmand",
    gallery: ["standGourmand", "trioField"],
    video: {
      key: "venteSolidaire",
      poster: "standGourmand",
      caption: "Vente solidaire — Septembre 2024.",
    },
    outcomes: [
      { value: "1 200€", label: "récoltés en une journée" },
      { value: "8", label: "bénévoles mobilisés" },
      { value: "100%", label: "reversés au voyage humanitaire" },
    ],
  },
  {
    slug: "stand-forum-associatif-2024",
    title: "Forum des associations — Vénissieux",
    category: "Stand & forum",
    status: "past",
    date: "Septembre 2024",
    isoDate: "2024-09-07T10:00:00+02:00",
    location: "Vénissieux — Halle Boxing Spirit",
    summary:
      "Recrutement de nouveaux bénévoles, présentation des projets en cours.",
    description: [
      "Stand tenu pendant le forum des associations de Vénissieux, accueilli dans la salle de notre partenaire Boxing Spirit. Présentation des actions en cours, du voyage humanitaire à venir, et recrutement de nouveaux bénévoles pour les maraudes hivernales.",
      "Plus de quarante personnes ont laissé leurs coordonnées pour rejoindre l'équipe. Une douzaine sont encore actifs aujourd'hui.",
    ],
    cover: "standRecruit",
    gallery: ["standRecruit", "standBoxe", "standGraff"],
    video: { key: "standRecrutement", poster: "standRecruit", caption: "Stand de recrutement." },
    outcomes: [
      { value: "40+", label: "contacts collectés" },
      { value: "12", label: "nouveaux bénévoles actifs" },
    ],
  },
  {
    slug: "gala-2023",
    title: "Soirée de gala 2023",
    category: "Gala & soirée",
    status: "past",
    date: "Mai 2023",
    isoDate: "2023-05-20T19:00:00+02:00",
    location: "Lyon — Salle réception",
    summary:
      "Première soirée de gala de l'association — levée de fonds pour la rénovation de Diawara.",
    description: [
      "Première soirée de gala organisée par l'association. Le but était simple : lever les fonds nécessaires à la rénovation de l'école de Diawara, dont l'état nous avait été signalé quelques mois plus tôt.",
      "120 invités, dîner solidaire, vente aux enchères, tombola, prises de parole. Un moment fondateur — c'est de cette soirée qu'est née la dynamique qui a permis le voyage de supervision de novembre 2023.",
    ],
    cover: "galaTeam",
    gallery: ["galaTeam", "foundersTuxedo"],
    outcomes: [
      { value: "120", label: "invités présents" },
      { value: "8 200€", label: "récoltés ce soir-là" },
      { value: "1", label: "école rénovée grâce à cette soirée" },
    ],
  },
  {
    slug: "voyage-mali-2023",
    title: "Mission terrain Mali — Distribution & rencontres",
    category: "Voyage humanitaire",
    status: "past",
    date: "Été 2023",
    isoDate: "2023-08-12T00:00:00+02:00",
    location: "Mali — Région de Bamako",
    summary:
      "Distribution alimentaire dans plusieurs villages, premières rencontres avec des chefs locaux.",
    description: [
      "Voyage de deux semaines au Mali, entre Bamako et plusieurs villages alentour. Distribution alimentaire, premières rencontres avec des chefs religieux et coutumiers locaux, et identification de besoins durables — accès à l'eau, scolarisation, santé.",
      "C'est lors de ce voyage que nous avons posé les bases du programme \"puits\" qui a abouti au forage de Tambacounda l'année suivante.",
    ],
    cover: "villageGroup",
    gallery: ["villageGroup", "selfieGroup", "trioField", "imamSenegal"],
    video: { key: "missionDistribution", poster: "villageGroup" },
    outcomes: [
      { value: "5", label: "villages visités" },
      { value: "200+", label: "familles soutenues" },
    ],
  },
];

export function getEventBySlug(slug: string) {
  return EVENTS.find((e) => e.slug === slug);
}

export function upcomingEvents() {
  return EVENTS.filter((e) => e.status === "upcoming").sort((a, b) =>
    a.isoDate.localeCompare(b.isoDate),
  );
}

export function pastEvents() {
  return EVENTS.filter((e) => e.status === "past").sort((a, b) =>
    b.isoDate.localeCompare(a.isoDate),
  );
}
