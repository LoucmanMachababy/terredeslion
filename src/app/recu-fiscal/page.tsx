import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = {
  title: "Reçu fiscal — La Terre des Lions",
  description:
    "Tout ce qu'il faut savoir sur la déduction fiscale de votre don à La Terre des Lions.",
};

export default function RecuFiscalPage() {
  return (
    <LegalPage
      eyebrow="Reçu fiscal"
      pageTitle={
        <>
          Votre don,
          <br />
          <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>déduit</em> à 66%.
        </>
      }
      intro="Comme tout don à une association d'intérêt général, votre soutien à La Terre des Lions ouvre droit à une réduction d'impôt importante."
      crumbLabel="Reçu fiscal"
      updated="Mai 2026"
      sections={[
        {
          title: "Pour les particuliers",
          paragraphs: [
            "66% de votre don est déductible de votre impôt sur le revenu, dans la limite de 20% du revenu imposable. Un don de 100€ vous coûte donc 34€ après réduction.",
            "Si vous dépassez le plafond de 20%, l'excédent est reportable sur les cinq années suivantes.",
          ],
        },
        {
          title: "Pour les entreprises",
          paragraphs: [
            "Les entreprises bénéficient d'une réduction de 60% du montant du don, dans la limite de 0,5% du chiffre d'affaires hors taxes (ou 20 000€, le plus élevé des deux).",
            "Un mécénat de compétences est également valorisable au coût de revient. Contactez-nous pour le détail des modalités.",
          ],
        },
        {
          title: "Réception du reçu",
          paragraphs: [
            "Le reçu fiscal CERFA n°11580*04 est envoyé automatiquement par email après chaque don. Pour les dons mensuels, un reçu cumulé est édité chaque début d'année pour la totalité des prélèvements de l'année précédente.",
            "Conservez ce reçu : il vous sera demandé en cas de contrôle fiscal. Aucune obligation de l'attacher à votre déclaration en ligne.",
          ],
        },
        {
          title: "Reçu non reçu ?",
          paragraphs: [
            "Vérifiez d'abord vos spams. Si rien dans les 7 jours suivant le don, écrivez à don@laterredeslions.org en précisant la date et le montant — nous renvoyons le document sous 48h.",
          ],
        },
      ]}
    />
  );
}
