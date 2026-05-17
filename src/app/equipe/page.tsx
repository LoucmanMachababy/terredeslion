import Image from "next/image";
import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Founders } from "@/components/sections/Founders";
import { Button } from "@/components/ui/Button";
import { photos, type PhotoKey } from "@/lib/media";

export const metadata: Metadata = {
  title: "Fondateurs & équipe — La Terre des Lions",
  description:
    "Moussa Ba, Yassine Faïz et l'ensemble des bénévoles qui font vivre l'association.",
};

const TEAM: { photo: PhotoKey; name: string; role: string }[] = [
  { photo: "trioField", name: "Équipe terrain", role: "Sénégal — 2024" },
  { photo: "maraudeFountain", name: "Bénévoles maraude", role: "Lyon — Place publique" },
  { photo: "villageGroup", name: "Mission Mali", role: "Distribution alimentaire" },
  { photo: "selfieGroup", name: "Voyage solidaire", role: "Sénégal — 2023" },
  { photo: "galaTeam", name: "Soirée annuelle", role: "Lyon — Levée de fonds" },
  { photo: "foundersTuxedo", name: "Moussa & Yassine", role: "Gala 2023" },
  { photo: "standBoxe", name: "Stand recrutement", role: "Lyon — Forum associatif" },
  { photo: "standGraff", name: "Stand de quartier", role: "Vénissieux" },
];

export default function EquipePage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Fondateurs & équipe"
        title={
          <>
            Les visages
            <br />
            derrière l'<em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>action</em>.
          </>
        }
        intro="Deux co-fondateurs, une soixantaine de bénévoles actifs, et un cercle plus large de soutiens. L'association est une chaîne — chaque maillon compte."
        photo={photos.galaTeam}
        photoAlt="Équipe de l'association"
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Équipe" }]}
      />

      <Founders />

      {/* Galerie équipe */}
      <section className="bg-cream py-20 md:py-28">
        <Container>
          <div className="max-w-3xl mb-12">
            <p className="eyebrow">Une équipe, plusieurs visages</p>
            <h2 className="font-display mt-5 text-[clamp(2rem,4vw,3rem)] leading-[1.05] text-ink">
              Soixante bénévoles
              <br />
              <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>actifs</em>.
            </h2>
            <p className="mt-6 text-[16px] leading-[1.7] text-ink-soft max-w-xl">
              Étudiants, salariés, parents, retraités, professionnels du médical ou
              de la communication. Tous donnent leur temps. Tous portent la même
              promesse.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {TEAM.map((m) => (
              <figure
                key={m.name + m.role}
                className="group relative aspect-square overflow-hidden bg-ink/5"
              >
                <Image
                  src={photos[m.photo]}
                  alt={m.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-night/80 via-transparent to-transparent opacity-90" />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 text-linen">
                  <p className="font-display text-[16px] leading-tight">{m.name}</p>
                  <p className="text-[10.5px] uppercase tracking-[0.18em] text-linen/65 mt-0.5">
                    {m.role}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ink-night text-linen py-20 md:py-28">
        <Container className="text-center">
          <p className="eyebrow text-copper">Vous aussi ?</p>
          <h2 className="font-display mt-5 text-[clamp(2.4rem,5vw,3.6rem)] leading-[1.05] text-linen max-w-2xl mx-auto">
            Une équipe se{" "}
            <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>construit</em>.
            <br />
            La nôtre vous attend.
          </h2>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button href="/benevolat" variant="primary" arrow>
              Devenir bénévole
            </Button>
            <Button href="/contact" variant="outline" arrow>
              Nous écrire
            </Button>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
