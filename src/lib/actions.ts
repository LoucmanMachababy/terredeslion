import { photos, type PhotoKey, type VideoKey } from "@/lib/media";

export type ActionRegion = "France" | "Afrique";

export type Action = {
  slug: string;
  region: ActionRegion;
  title: string;
  shortDesc: string;
  longDesc: string;
  /** Bullet points avec chiffres concrets */
  proofs: { value: string; label: string }[];
  photo: PhotoKey;
  gallery: PhotoKey[];
  /** Vidéo associée — affichée sur la page détail si présente */
  video?: { key: VideoKey; poster: PhotoKey; caption?: string };
  /** Phrase manifeste qui donne l'angle */
  angle: string;
};

export const ACTIONS: Action[] = [
  {
    slug: "maraudes",
    region: "France",
    title: "Maraudes solidaires",
    shortDesc:
      "Chaque semaine, repas chauds et présence dans les rues de Lyon.",
    longDesc:
      "Les maraudes sont l'origine de l'association. Tous les samedis soirs, une équipe de bénévoles prépare des repas chauds, des boissons, des colis d'hygiène, puis sillonne les rues de Lyon, Vénissieux et la Part-Dieu à la rencontre des personnes sans-abri. Les maraudes ne sont pas un service alimentaire — elles sont un moment de présence. On s'arrête, on s'assoit, on parle.",
    proofs: [
      { value: "300+", label: "maraudes depuis 2020" },
      { value: "90 000+", label: "repas distribués" },
      { value: "60", label: "bénévoles actifs" },
    ],
    photo: "maraudePrep",
    gallery: ["maraudePrep", "maraudeBags", "maraudeFountain", "maraudeBack"],
    video: {
      key: "maraudesVlog",
      poster: "maraudePrep",
      caption: "Vénissieux — Préparation et tournée d'un soir de maraude.",
    },
    angle:
      "Pas de discours. Pas de tract. Une barquette chaude, un café, et le temps de s'asseoir.",
  },
  {
    slug: "colis",
    region: "France",
    title: "Colis alimentaires",
    shortDesc:
      "Distribution mensuelle aux familles en précarité, partout en région lyonnaise.",
    longDesc:
      "Une fois par mois, l'association assemble et livre des colis alimentaires complets — pâtes, riz, conserves, produits frais, hygiène — à des familles identifiées par les services sociaux ou par notre réseau. Pas de quota, pas de file d'attente : chaque colis est livré, parfois en main propre, toujours sans bureaucratie.",
    proofs: [
      { value: "180+", label: "familles soutenues" },
      { value: "1×/mois", label: "fréquence régulière" },
      { value: "0€", label: "frais demandés" },
    ],
    photo: "maraudeBags",
    gallery: ["maraudeBags", "maraudePrep", "maraudeLyon"],
    video: {
      key: "maraudesLogistique",
      poster: "maraudeBack",
      caption: "Avant la tournée — bénévoles et camion de distribution.",
    },
    angle: "Un colis n'est pas un secours. C'est un coup de pouce de voisin.",
  },
  {
    slug: "ramadan",
    region: "France",
    title: "Ramadan solidaire",
    shortDesc:
      "Repas chauds et colis pour les jeûneurs en difficulté, en France et en Afrique.",
    longDesc:
      "Pendant le mois de Ramadan, l'association double le rythme. Repas chauds servis chaque soir au moment de l'iftar, colis renforcés livrés en début de mois, distributions ciblées dans plusieurs villages au Sénégal. Une logistique exceptionnelle, soutenue chaque année par une centaine de bénévoles.",
    proofs: [
      { value: "30", label: "jours d'action continue" },
      { value: "TODO", label: "colis distribués en 2026" },
      { value: "2", label: "continents simultanés" },
    ],
    photo: "trioField",
    gallery: ["trioField", "villageGroup", "imamSenegal"],
    video: {
      key: "missionDistribution",
      poster: "villageGroup",
      caption: "Mission terrain — distribution dans un village du Sahel.",
    },
    angle:
      "Pendant trente nuits, la solidarité se mange chaude.",
  },
  {
    slug: "eau",
    region: "Afrique",
    title: "Eau & puits",
    shortDesc:
      "Forage et installation de puits dans les villages sans accès à l'eau potable.",
    longDesc:
      "Construire un puits, ce n'est pas planter un trou dans le sol. C'est négocier le terrain avec la communauté, étudier la nappe phréatique, financer un forage profond, installer une pompe résistante, former un référent local pour l'entretien. Chaque puits est documenté, géolocalisé, et son fonctionnement est suivi pendant 24 mois après livraison.",
    proofs: [
      { value: "20+", label: "puits en service" },
      { value: "12 000+", label: "personnes desservies" },
      { value: "24 mois", label: "suivi post-livraison" },
    ],
    photo: "imamSenegal",
    gallery: ["imamSenegal", "villageGroup", "trioField"],
    video: {
      key: "arriveeVillage",
      poster: "villageGroup",
      caption: "Arrivée au village — accueil par les enfants.",
    },
    angle:
      "Un puits, c'est cinq heures de marche en moins, chaque jour, pour une mère.",
  },
  {
    slug: "education",
    region: "Afrique",
    title: "Éducation",
    shortDesc:
      "École de Diawara : rénovation, fournitures, scolarisation durable.",
    longDesc:
      "L'école communautaire de Diawara, au Sénégal, accueille 240 élèves. Quand l'association s'engage en 2023, le bâtiment principal menace ruine, les bancs manquent, les manuels datent. Une collecte ciblée, un voyage de supervision, et trois mois de chantier plus tard, l'école est rénovée. L'engagement continue : fournitures chaque rentrée, suivi pédagogique, soutien aux enseignants.",
    proofs: [
      { value: "240", label: "élèves scolarisés" },
      { value: "100 000+", label: "fournitures distribuées" },
      { value: "1", label: "école rénovée intégralement" },
    ],
    photo: "educationDiawara",
    gallery: [
      "educationDiawara",
      "childrenGroup",
      "childrenGreenGesture",
      "childBoyGreen",
    ],
    video: {
      key: "orphelinatRires",
      poster: "childrenGreenGesture",
      caption: "Salle de classe — moments de vie après les travaux.",
    },
    angle:
      "Diawara, l'école qui ne devait plus tomber.",
  },
  {
    slug: "sante",
    region: "Afrique",
    title: "Santé",
    shortDesc:
      "Don d'équipement médical et financement de soins en zones reculées.",
    longDesc:
      "En 2024, à la demande d'un médecin local, l'association finance et livre un échographe à l'hôpital de Kounghany. Premier équipement médical lourd offert. Suivi mensuel des consultations effectuées avec l'appareil. D'autres dons d'équipement sont en préparation : matériel de maternité, médicaments essentiels, formations.",
    proofs: [
      { value: "1", label: "échographe livré (Kounghany)" },
      { value: "+200", label: "consultations facilitées / mois" },
      { value: "3", label: "structures partenaires" },
    ],
    photo: "orphanageFacade",
    gallery: ["orphanageFacade", "imamSenegal", "villageGroup"],
    angle:
      "Une machine ne soigne pas. Mais sans elle, le médecin ne peut rien.",
  },
  {
    slug: "orphelins",
    region: "Afrique",
    title: "Parrainage d'orphelins",
    shortDesc:
      "15 enfants soutenus chaque mois — éducation, santé, foyer.",
    longDesc:
      "Le parrainage est un engagement mensuel direct. Chaque parrain ou marraine soutient un enfant identifié, dont la situation familiale a été documentée. Les fonds couvrent la scolarisation, les soins, les vêtements, l'alimentation. Un point trimestriel est envoyé à chaque parrain avec photos et nouvelles. Pas de plateforme, pas d'intermédiaire — la relation est tenue par l'association.",
    proofs: [
      { value: "15", label: "orphelins parrainés / mois" },
      { value: "30€", label: "engagement mensuel moyen" },
      { value: "4", label: "rapports / an envoyés aux parrains" },
    ],
    photo: "orphanageGroup",
    gallery: [
      "orphanageGroup",
      "orphanageEntrance",
      "orphanageFacade",
      "childGirlHijab",
    ],
    video: {
      key: "orphelinatRires",
      poster: "orphanageGroup",
      caption: "Orphelinat — un moment de rire avec les enfants.",
    },
    angle:
      "Trente euros par mois, et un visage par lequel ils tiennent.",
  },
];

export function getActionsByRegion(region: ActionRegion) {
  return ACTIONS.filter((a) => a.region === region);
}

export function getActionBySlug(slug: string) {
  return ACTIONS.find((a) => a.slug === slug);
}
