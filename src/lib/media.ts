// Media catalog — alias each photo by its narrative role rather than its UUID.
// Files live in /public/photos and /public/videos.

const P = "/photos";
const V = "/videos";

export const photos = {
  // Hero candidates
  heroTeamSenegal: `${P}/5a784fe8-31c8-42bd-8fb5-b8d0339112b4.JPG`,
  heroChildPortrait: `${P}/c7f46d06-3201-4f56-8cd5-73669647756b.JPG`,

  // Bureau & équipe — portraits identifiés
  founderMoussa: `${P}/1d18065c-3b78-42b3-a898-b07ad18070f4.JPG`, // Moussa Ba — co-fondateur
  founderYassine: `${P}/Yasine-Faiz-CoFondateur.JPG`, // Yassine Faïz — co-fondateur
  treasurerMustapha: `${P}/69b8ee82-6299-4bf6-998a-bf0b2230c805.JPG`, // Mustapha Tahourit — trésorier
  secretaryAyoub: `${P}/ayoub-amadid-seretaire.JPG`, // Ayoub Amadid — secrétaire
  foundersTuxedo: `${P}/29c3dc72-e9f9-4920-85b7-9ad8ab712f58.JPG`,
  trioField: `${P}/36dea621-7bf3-4806-a64f-79a6ab9b4114.JPG`,

  // France — maraudes
  maraudePrep: `${P}/7ed16c01-7988-44a1-b774-e8dce7140945.JPG`,
  maraudeBags: `${P}/a7460d07-c1ca-4102-8de0-7c8aff57a768.JPG`,
  maraudeBack: `${P}/3a565e2d-057b-4fa9-bc34-5a7f45c2d816.JPG`,
  maraudeLyon: `${P}/438308f5-0d06-46d5-9f1a-a6080c020d3b.JPG`,
  maraudeFountain: `${P}/b7e71060-7d7e-497d-853e-b9086a575ae6.JPG`,

  // Africa — children
  childGirlHijab: `${P}/e0809c8e-f7ab-414d-8848-ac46758400ae.JPG`,
  childBoyGreen: `${P}/b1a11fa7-9748-47b9-b494-4722442cc459.JPG`,
  childrenGreenGesture: `${P}/a78a71d7-6258-4041-bffb-6e2f48e71cd4.JPG`,
  childrenGroup: `${P}/0f6b3871-3ac8-4259-bffa-96c91276664c.JPG`,
  childrenTriptych: `${P}/6c7567a8-3e9a-4d70-81f6-63a2ccd1b3e5.JPG`,

  // Africa — field & infrastructure
  educationDiawara: `${P}/8d14a1e5-91d7-4fbd-9d03-8c85defd2909.JPG`,
  villageGroup: `${P}/8cfb53ae-5fe3-4a8f-b322-afd1cc770612.JPG`,
  selfieGroup: `${P}/01728f03-9620-4ab6-9dc8-fd088912be4a.JPG`,
  orphanageEntrance: `${P}/c2e795d3-5a18-4aa5-a804-a8729d67eca7.JPG`,
  orphanageGroup: `${P}/d818d460-68f3-4d36-bb90-45b51b75582b.JPG`,
  orphanageFacade: `${P}/7382da41-ed23-4857-b252-2ba8a5d6ef6a.JPG`,
  imamSenegal: `${P}/7f5dcc8d-6458-4964-8e34-8b4d1d497438.JPG`,

  // Events & community
  standBoxe: `${P}/15e2536b-28a4-4b50-a78c-86e785c5da63.JPG`,
  standGraff: `${P}/532b8f8a-485a-4d87-8e43-76e2b0b37318.JPG`,
  standGourmand: `${P}/e3c6d949-7687-481f-8175-afcb89405510.JPG`,
  galaTeam: `${P}/b60e6551-dae3-4b6e-9179-ab721d7f1688.JPG`,
  standRecruit: `${P}/475b7ac7-1a43-424a-a32d-b9a7365162ab.JPG`,
} as const;

/**
 * Catalogue vidéo — chaque clé correspond à un contenu identifié
 * par analyse de frame. Métadonnées dans VIDEO_META.
 */
export const videos = {
  // ─── Maraudes & France ──────────────────────────────────
  maraudesVlog: `${V}/maraudes-vlog.mp4`, // 35s — VLOG "Soir de maraude", préparation sacs
  maraudesLyon: `${V}/maraudes-lyon.mp4`, // 25s — Équipe Place des Jacobins, gilets bleus
  maraudesLogistique: `${V}/maraudes-logistique.mp4`, // 3s — Bénévoles devant camion Europcar

  // ─── Afrique terrain ────────────────────────────────────
  missionDistribution: `${V}/mission-distribution.mp4`, // 27s — Distribution village, foule d'enfants
  arriveeVillage: `${V}/arrivee-village.mp4`, // 8s — Enfants saluent depuis véhicule
  orphelinatRires: `${V}/orphelinat-rires.mp4`, // 10s — Enfants orphelinat uniformes verts

  // ─── Événements & vie associative ───────────────────────
  venteSolidaire: `${V}/vente-solidaire.mp4`, // 19s — Vente spécialités sénégalaises pour voyage
  standGourmand: `${V}/stand-gourmand.mp4`, // 8s — Cadre stand gourmand ASAPO
  standRecrutement: `${V}/stand-recrutement.mp4`, // 8s — Kakémono officiel salle de boxe
  galaTable: `${V}/gala-table.mp4`, // 5s — Table dressée gala
  salleBoxe: `${V}/salle-boxe.mp4`, // 11s — Salle de boxe partenaire

  // ─── Coulisses ──────────────────────────────────────────
  coulissesInterview: `${V}/coulisses-interview.mp4`, // 26s — Interview fondateur, fou rire
  coulissesPhoto: `${V}/coulisses-photo.mp4`, // 6s — Photographe au reflex
  afficheLocale: `${V}/affiche-locale.mp4`, // 3s — Affiche QR au mur
} as const;

export type VideoKey = keyof typeof videos;

/** Métadonnées pour chaque vidéo — sert aux légendes et à la sélection. */
export const VIDEO_META: Record<
  VideoKey,
  {
    duration: number;
    caption: string;
    context: string;
    orientation: "portrait" | "landscape";
  }
> = {
  maraudesVlog: { duration: 35, caption: "Soir de maraude — VLOG", context: "Vénissieux, préparation des sacs", orientation: "portrait" },
  maraudesLyon: { duration: 25, caption: "Nos maraudes — Lyon", context: "Place des Jacobins, équipe en gilets", orientation: "portrait" },
  maraudesLogistique: { duration: 3, caption: "Avant la tournée", context: "Logistique, départ en camion", orientation: "landscape" },
  missionDistribution: { duration: 27, caption: "Distribution — Mission terrain", context: "Village, foule d'enfants", orientation: "portrait" },
  arriveeVillage: { duration: 8, caption: "Arrivée au village", context: "Accueil par les enfants", orientation: "portrait" },
  orphelinatRires: { duration: 10, caption: "Orphelinat — moments de rire", context: "Enfants en uniforme vert", orientation: "landscape" },
  venteSolidaire: { duration: 19, caption: "Vente solidaire", context: "Spécialités sénégalaises pour voyage", orientation: "portrait" },
  standGourmand: { duration: 8, caption: "Stand gourmand", context: "Partenariat ASAPO", orientation: "landscape" },
  standRecrutement: { duration: 8, caption: "Stand de recrutement", context: "Forum associatif", orientation: "landscape" },
  galaTable: { duration: 5, caption: "Soirée annuelle", context: "Table dressée pour le gala", orientation: "portrait" },
  salleBoxe: { duration: 11, caption: "Salle partenaire", context: "Lieu de rencontres et événements", orientation: "landscape" },
  coulissesInterview: { duration: 26, caption: "Coulisses — Interview", context: "Avant l'enregistrement", orientation: "portrait" },
  coulissesPhoto: { duration: 6, caption: "Coulisses — Reportage photo", context: "Le photographe au travail", orientation: "portrait" },
  afficheLocale: { duration: 3, caption: "Notre signalétique", context: "Affiche QR au mur", orientation: "landscape" },
};

export type PhotoKey = keyof typeof photos;
