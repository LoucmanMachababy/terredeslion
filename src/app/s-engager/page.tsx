import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/ui/PageHero";
import { Engage } from "@/components/sections/Engage";
import { photos } from "@/lib/media";

export const metadata: Metadata = {
  title: "S'engager — La Terre des Lions",
  description:
    "Quatre façons d'agir : faire un don, devenir bénévole, devenir partenaire, parrainer un orphelin.",
};

export default function SEngagerPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Rejoignez-nous"
        title={
          <>
            Quatre façons
            <br />
            d'<em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>agir</em>.
          </>
        }
        intro="Chacun a sa façon de s'engager : un don, du temps, un savoir-faire, un nom. Choisissez la vôtre."
        photo={photos.maraudeFountain}
        photoAlt="Bénévoles de l'association"
        crumbs={[{ label: "Accueil", href: "/" }, { label: "S'engager" }]}
      />
      <Engage />
    </SiteShell>
  );
}
