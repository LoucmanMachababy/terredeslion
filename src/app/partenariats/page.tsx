import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { photos } from "@/lib/media";

export const metadata: Metadata = {
  title: "Partenariats — La Terre des Lions",
  description:
    "Entreprises, fondations, institutions : engageons-nous ensemble. Partenariat financier, mécénat de compétences, soutien logistique.",
};

const FORMATS = [
  {
    title: "Partenariat financier",
    body:
      "Soutien direct d'un projet identifié — école, puits, mission. Convention écrite, reporting trimestriel, présence sur les supports si souhaitée.",
    examples: ["Financement complet de l'école de Diawara", "Co-financement d'un puits"],
  },
  {
    title: "Mécénat de compétences",
    body:
      "Mise à disposition de salariés sur des missions spécifiques : juridique, comptable, médical, communication, traduction.",
    examples: ["Audit comptable annuel", "Photographe pour mission terrain"],
  },
  {
    title: "Soutien logistique",
    body:
      "Don en nature de matériel, transport, hébergement, locaux. Particulièrement utile en amont des distributions du Ramadan.",
    examples: ["Don de matériel médical", "Transport pour livraisons d'un puits"],
  },
];

const PARTNERS_TYPES = [
  "Entreprises (TPE, PME, grandes entreprises)",
  "Fondations privées",
  "Collectivités locales et institutions",
  "Associations partenaires",
  "Mécènes individuels",
];

export default function PartenariatsPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Partenariats"
        title={
          <>
            Engageons-nous
            <br />
            <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>ensemble</em>.
          </>
        }
        intro="Un partenariat n'est pas un logo en bas de page. C'est un projet co-construit, documenté, et tenu sur la durée."
        photo={photos.standGourmand}
        photoAlt="Stand partenaire de l'association"
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "S'engager", href: "/s-engager" },
          { label: "Partenariats" },
        ]}
      />

      <section className="bg-linen py-20 md:py-28">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <p className="eyebrow">Trois formats</p>
              <h2 className="font-display mt-5 text-[clamp(2rem,4vw,3rem)] leading-[1.05] text-ink">
                Comment on{" "}
                <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>collabore</em>.
              </h2>
              <p className="mt-6 text-[16px] leading-[1.7] text-ink-soft max-w-md">
                Chaque partenariat fait l'objet d'une convention écrite, d'un cadrage
                précis du livrable attendu, et d'un suivi clair côté association.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-10">
              {FORMATS.map((f, i) => (
                <article
                  key={f.title}
                  className="border-t border-ink/15 pt-6"
                >
                  <p className="font-display text-[10px] uppercase tracking-[0.2em] text-ocre">
                    Format 0{i + 1}
                  </p>
                  <h3 className="mt-2 font-display text-[26px] md:text-[28px] text-ink">
                    {f.title}
                  </h3>
                  <p className="mt-3 text-[15.5px] leading-[1.7] text-ink-soft max-w-2xl">
                    {f.body}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {f.examples.map((ex) => (
                      <li
                        key={ex}
                        className="text-[12px] uppercase tracking-[0.14em] text-ink-soft px-3 py-1.5 bg-sand"
                      >
                        {ex}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-ink-night text-linen py-20 md:py-28">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <p className="eyebrow text-copper">Profils accompagnés</p>
              <h2 className="font-display mt-5 text-[clamp(2rem,4vw,3rem)] leading-[1.05] text-linen">
                Qui peut nous{" "}
                <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>rejoindre</em>.
              </h2>
            </div>
            <ul className="lg:col-span-7 space-y-4 lg:pt-2">
              {PARTNERS_TYPES.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-4 text-[16px] text-linen/85 border-b border-linen/10 pb-4"
                >
                  <span className="font-display text-ocre text-xl">·</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-sand py-20 md:py-28">
        <Container size="narrow" className="text-center">
          <p className="eyebrow">Prochaine étape</p>
          <h2 className="font-display mt-5 text-[clamp(2rem,4vw,3rem)] leading-[1.05] text-ink">
            Un café,
            <br />
            une <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>conversation</em>.
          </h2>
          <p className="mt-6 text-[16px] leading-[1.7] text-ink-soft max-w-xl mx-auto">
            Le meilleur partenariat commence toujours par un échange direct. Écrivez-nous,
            nous proposons un rendez-vous sous 7 jours.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button href="/contact" variant="primary" arrow>
              Prendre contact
            </Button>
            <Link
              href="/transparence"
              className="text-[13px] uppercase tracking-[0.18em] text-ink link-underline"
            >
              Voir nos comptes annuels
            </Link>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
