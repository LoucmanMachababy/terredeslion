import { photos, videos, type PhotoKey, type VideoKey } from "@/lib/media";

export type Reportage = {
  slug: string;
  category: "Sénégal" | "Diawara" | "Vénissieux" | "Kounghany" | "Mali";
  date: string; // affichage humain
  publishedAt: string; // ISO
  readingMinutes: number;
  title: string;
  chapeau: string;
  cover: PhotoKey;
  /** Vidéo associée au reportage — affichée dans l'en-tête de l'article */
  video?: VideoKey;
  /** Chapitres rédactionnels — alternance texte / photo / citation */
  body: ReportageBlock[];
  author: string;
};

type ReportageBlock =
  | { type: "paragraph"; text: string }
  | { type: "subheading"; text: string }
  | { type: "image"; photo: PhotoKey; caption?: string }
  | { type: "video"; video: VideoKey; poster: PhotoKey; caption?: string }
  | { type: "quote"; text: string; attribution?: string };

export const REPORTAGES: Reportage[] = [
  {
    slug: "diawara-l-ecole-qui-ne-devait-plus-tomber",
    category: "Diawara",
    date: "Mars 2024",
    publishedAt: "2024-03-12",
    readingMinutes: 7,
    title: "Diawara, l'école qui ne devait plus tomber",
    chapeau:
      "Trois mois de chantier, 240 élèves, une école sauvée du délabrement. Récit d'une promesse tenue, dans la région de Tambacounda.",
    cover: "educationDiawara",
    video: "orphelinatRires",
    author: "Équipe La Terre des Lions",
    body: [
      {
        type: "paragraph",
        text: "Le bâtiment principal penchait. Pas une métaphore : il penchait littéralement, et les enseignants le savaient depuis deux ans. Quand nous arrivons à Diawara en novembre 2023, le directeur ne demande pas grand-chose. Il demande que l'école tienne debout l'année suivante.",
      },
      {
        type: "image",
        photo: "childrenGroup",
        caption:
          "Diawara, novembre 2023. Les classes continuent malgré l'état du bâtiment.",
      },
      {
        type: "video",
        video: "orphelinatRires",
        poster: "childrenGreenGesture",
        caption: "Diawara, mars 2024 — un moment de rire dans les nouvelles classes.",
      },
      {
        type: "subheading",
        text: "Trois mois pour tout reprendre",
      },
      {
        type: "paragraph",
        text: "Une collecte ciblée est lancée à Lyon en décembre. L'objectif : 18 000 €. Il sera atteint en six semaines. Les fonds permettent de financer la rénovation complète des trois salles de classe, le remplacement de la toiture, le mobilier scolaire neuf, et la fourniture d'un lot de manuels pour deux promotions. Une équipe de bénévoles part superviser les travaux pendant trois semaines. Pas de sous-traitance opaque : chaque facture est documentée.",
      },
      {
        type: "quote",
        text: "On ne voulait pas refaire l'école \"pour les photos\". On voulait que dix ans après, elle soit encore là.",
        attribution: "Moussa Ba, co-fondateur",
      },
      {
        type: "subheading",
        text: "Et après ?",
      },
      {
        type: "paragraph",
        text: "L'engagement n'est pas terminé. Chaque rentrée scolaire, des fournitures sont envoyées. Un suivi pédagogique trimestriel a été mis en place avec le directeur de l'école. Une phase 2 est en cours de financement pour rénover la cantine et créer un point d'eau dans la cour. Diawara n'est pas une opération ponctuelle. C'est un rendez-vous tenu, année après année.",
      },
      {
        type: "image",
        photo: "childrenGreenGesture",
        caption: "Diawara, mars 2024. La rentrée dans les nouvelles salles.",
      },
      {
        type: "paragraph",
        text: "240 enfants. Une école. Une trace.",
      },
    ],
  },
  {
    slug: "trente-nuits-de-maraude",
    category: "Vénissieux",
    date: "Décembre 2024",
    publishedAt: "2024-12-22",
    readingMinutes: 5,
    title: "Trente nuits de maraude",
    chapeau:
      "Décembre à Lyon. Quatre équipes, six soirs par semaine, mille repas chauds. Carnet de route d'un mois d'hiver.",
    cover: "maraudePrep",
    video: "maraudesVlog",
    author: "Équipe La Terre des Lions",
    body: [
      {
        type: "paragraph",
        text: "Décembre 2024. Lyon est sous une vague de froid sévère. L'association passe en régime renforcé : six soirs par semaine au lieu de un, quatre équipes au lieu d'une, des barquettes plus copieuses, des couvertures supplémentaires. Le ton de l'opération est posé en réunion : on ne fait pas de spectacle, on fait du chaud.",
      },
      {
        type: "image",
        photo: "maraudePrep",
        caption: "Vénissieux, 14 décembre 2024. Préparation des barquettes.",
      },
      {
        type: "video",
        video: "maraudesVlog",
        poster: "maraudePrep",
        caption: "Vénissieux — VLOG d'un soir de maraude (35s).",
      },
      {
        type: "subheading",
        text: "La mécanique",
      },
      {
        type: "paragraph",
        text: "16h : courses et préparation. 18h : départ des équipes en voiture. 19h-22h : tournée. Quatre circuits définis, mais les équipes s'arrêtent partout où elles voient quelqu'un. Pas d'objectif chiffré, pas de quota — la règle est que personne d'identifié ne reste sans repas chaud.",
      },
      {
        type: "quote",
        text: "Tu donnes pas une barquette. Tu donnes un moment où la personne se sent vue.",
        attribution: "Yassine, bénévole depuis 2021",
      },
      {
        type: "paragraph",
        text: "Bilan de décembre : 1080 repas chauds servis, 220 colis hygiène, 60 couvertures, et un nombre incalculable de cafés. La logistique repose sur six bénévoles qui s'occupent de la cuisine en journée, et une trentaine qui tournent en soirée. Tous donnent leur temps, sans exception.",
      },
      {
        type: "image",
        photo: "maraudeBags",
        caption: "Lyon, 19 décembre. Les sacs prêts à partir.",
      },
    ],
  },
  {
    slug: "l-echographe-qui-change-kounghany",
    category: "Kounghany",
    date: "Avril 2024",
    publishedAt: "2024-04-05",
    readingMinutes: 6,
    title: "L'échographe qui change Kounghany",
    chapeau:
      "Pourquoi un seul appareil médical peut transformer le quotidien d'un hôpital de zone reculée. Récit d'une livraison.",
    cover: "orphanageFacade",
    video: "missionDistribution",
    author: "Équipe La Terre des Lions",
    body: [
      {
        type: "paragraph",
        text: "L'appel est arrivé en janvier 2024. Un médecin de l'hôpital de Kounghany, dans le sud du Sénégal, contacte l'association via un parrain commun. Le besoin : un échographe. Pas pour faire des examens de complaisance. Pour pouvoir, enfin, suivre les grossesses à risque sans envoyer les patientes à six heures de route.",
      },
      {
        type: "subheading",
        text: "Trois mois entre l'appel et la livraison",
      },
      {
        type: "paragraph",
        text: "Le matériel est identifié avec un médecin partenaire à Lyon. Modèle portable, fiable, adapté aux conditions locales. Coût total avec transport : 14 200 €. La collecte est lancée en février, soldée en mars. La livraison se fait en main propre par une équipe de bénévoles qui profite du voyage pour vérifier l'installation et former le personnel à l'usage.",
      },
      {
        type: "quote",
        text: "On ne donne pas une machine. On donne un médecin la possibilité de faire son métier.",
      },
      {
        type: "image",
        photo: "imamSenegal",
        caption: "Kounghany, mars 2024. Premiers tests sur place.",
      },
      {
        type: "subheading",
        text: "Le suivi",
      },
      {
        type: "paragraph",
        text: "Depuis avril 2024, l'hôpital nous envoie un point mensuel : nombre de consultations effectuées avec l'appareil, profils suivis, anomalies détectées. À ce jour : +200 consultations facilitées par mois en moyenne, et plusieurs grossesses à risque suivies sans déplacement vers Tambacounda. Le don d'un échographe ne change pas le monde. Il change Kounghany.",
      },
    ],
  },
];

export function getReportageBySlug(slug: string) {
  return REPORTAGES.find((r) => r.slug === slug);
}
