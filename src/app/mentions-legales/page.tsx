import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = {
  title: "Mentions légales — La Terre des Lions",
  description: "Informations légales et éditoriales du site laterredeslions.org.",
};

export default function MentionsLegalesPage() {
  return (
    <LegalPage
      eyebrow="Mentions légales"
      pageTitle={
        <>
          Mentions
          <br />
          légales.
        </>
      }
      crumbLabel="Mentions légales"
      updated="Mai 2026"
      sections={[
        {
          title: "Éditeur du site",
          list: [
            { label: "Raison sociale", value: "Association La Terre des Lions" },
            { label: "Statut", value: "Association loi 1901" },
            { label: "Adresse", value: "Vénissieux, Métropole de Lyon, France" },
            { label: "Email", value: "contact@laterredeslions.org" },
            { label: "Directeur de publication", value: "Le président en exercice" },
          ],
        },
        {
          title: "Hébergement",
          paragraphs: [
            "Le site est hébergé par Vercel Inc. — 440 N Barranca Ave #4133, Covina, CA 91723, USA.",
          ],
        },
        {
          title: "Propriété intellectuelle",
          paragraphs: [
            "L'ensemble des contenus du site (textes, photographies, vidéos, identité visuelle) est la propriété exclusive de l'Association La Terre des Lions, à l'exception des contenus tiers explicitement crédités.",
            "Toute reproduction, représentation, modification ou exploitation, totale ou partielle, sans accord écrit préalable est interdite.",
          ],
        },
        {
          title: "Crédits",
          paragraphs: [
            "Photographies : équipe et bénévoles de La Terre des Lions. Conception et développement : équipe digitale interne.",
          ],
        },
        {
          title: "Contact",
          paragraphs: [
            "Pour toute question relative aux présentes mentions, écrivez à contact@laterredeslions.org.",
          ],
        },
      ]}
    />
  );
}
