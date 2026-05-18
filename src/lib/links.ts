/**
 * Liens externes officiels — centralisés pour faciliter les mises à jour.
 */

export const HELLOASSO = {
  /** Formulaire de parrainage / soutien orphelin */
  parrainageOrphelin:
    "https://www.helloasso.com/associations/la-terre-des-lions/formulaires/1",
  /** Formulaire pour soutenir nos projets (école, puits, missions) */
  projets:
    "https://www.helloasso.com/associations/la-terre-des-lions/formulaires/3",
} as const;

/** Don général : par défaut, on dirige vers la page projets. */
export const DON_DEFAULT = HELLOASSO.projets;

export const SOCIALS = {
  instagram: "https://www.instagram.com/laterredeslions",
  tiktok: "https://www.tiktok.com/@laterredeslions",
} as const;

export const CONTACTS = {
  general: "contact@laterredeslions.org",
  don: "don@laterredeslions.org",
  benevolat: "benevolat@laterredeslions.org",
  partenariats: "partenariats@laterredeslions.org",
  presse: "presse@laterredeslions.org",
  phone1: "+33 7 58 62 33 92",
  phone2: "+33 6 17 59 40 06",
} as const;
