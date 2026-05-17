import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = {
  title: "Politique de confidentialité — La Terre des Lions",
  description:
    "Comment nous collectons, utilisons et protégeons vos données personnelles.",
};

export default function ConfidentialitePage() {
  return (
    <LegalPage
      eyebrow="Confidentialité"
      pageTitle={
        <>
          Vos données,
          <br />
          notre <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>responsabilité</em>.
        </>
      }
      intro="Nous collectons le strict nécessaire pour gérer la relation avec nos donateurs, bénévoles et partenaires. Aucune revente, aucun usage publicitaire."
      crumbLabel="Confidentialité"
      updated="Mai 2026"
      sections={[
        {
          title: "Données collectées",
          paragraphs: [
            "Lors d'un don, d'une candidature de bénévolat ou d'un message via le formulaire de contact, nous collectons : nom, prénom, email, téléphone (optionnel), montant et fréquence du don le cas échéant.",
            "Aucune donnée bancaire n'est stockée sur nos serveurs. Les paiements sont traités par notre prestataire HelloAsso, agréé établissement de paiement.",
          ],
        },
        {
          title: "Finalités",
          paragraphs: [
            "Vos données sont utilisées uniquement pour : gérer la relation avec vous (envoi de reçus, mises à jour des projets), assurer le suivi comptable de l'association, et vous informer ponctuellement de nos actions si vous en avez explicitement consenti.",
          ],
        },
        {
          title: "Durée de conservation",
          paragraphs: [
            "Données comptables : 10 ans (obligation légale). Données de prospection : 3 ans après le dernier contact. Vous pouvez à tout moment demander la suppression de vos données non liées à une obligation comptable.",
          ],
        },
        {
          title: "Vos droits",
          paragraphs: [
            "Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, de portabilité et d'opposition au traitement de vos données. Pour exercer ces droits, écrivez à contact@laterredeslions.org en précisant l'objet « RGPD ».",
            "En cas de désaccord persistant, vous pouvez saisir la CNIL (cnil.fr).",
          ],
        },
        {
          title: "Cookies",
          paragraphs: [
            "Notre site utilise uniquement Plausible Analytics, un service de mesure d'audience respectueux de la vie privée, sans cookie ni traceur.",
          ],
        },
      ]}
    />
  );
}
