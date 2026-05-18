import Image from "next/image";
import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Impact } from "@/components/sections/Impact";
import { VideoManifesto } from "@/components/sections/VideoManifesto";
import { Transparency } from "@/components/sections/Transparency";
import { Button } from "@/components/ui/Button";
import { photos } from "@/lib/media";

export const metadata: Metadata = {
  title: "Notre impact — La Terre des Lions",
  description:
    "Cinq ans de terrain. Des chiffres, des lieux, des dates — vérifiables et publiés.",
};

const TRACES = [
  {
    title: "École de Diawara",
    location: "Diawara, Sénégal · Région de Tambacounda",
    date: "2023",
    detail:
      "Bâtiment principal rénové, fournitures pour 240 élèves, suivi pédagogique annuel.",
    photo: photos.educationDiawara,
  },
  {
    title: "Échographe — Hôpital de Kounghany",
    location: "Kounghany, Sénégal",
    date: "Mars 2024",
    detail:
      "Échographe livré à l'hôpital local. +200 consultations facilitées par mois.",
    photo: photos.orphanageFacade,
  },
  {
    title: "Puits de Tambacounda",
    location: "Tambacounda, Sénégal",
    date: "2022 (en service)",
    detail:
      "Forage, pompe, formation d'un référent local. 600 habitants desservis.",
    photo: photos.imamSenegal,
  },
  {
    title: "Maraudes hebdomadaires",
    location: "Vénissieux · Lyon · Part-Dieu",
    date: "Depuis avril 2020",
    detail:
      "300+ maraudes effectuées, 90 000+ repas distribués, 60 bénévoles actifs.",
    photo: photos.maraudePrep,
  },
  {
    title: "Ramadan solidaire",
    location: "France & Sénégal",
    date: "Chaque année depuis 2021",
    detail:
      "Repas chauds, colis renforcés, distributions ciblées. Bilan 2026 : TODO colis distribués.",
    photo: photos.trioField,
  },
  {
    title: "Parrainage d'orphelins",
    location: "Sénégal",
    date: "Mensuel · depuis 2022",
    detail:
      "15 enfants suivis. Scolarisation, soins, foyer. 4 rapports annuels aux parrains.",
    photo: photos.orphanageGroup,
  },
];

export default function ImpactPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Impact"
        title={
          <>
            Pas un slogan.
            <br />
            Une <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>trace</em>.
          </>
        }
        intro="Cinq ans de terrain. Des chiffres, des lieux, des dates — vérifiables. Cette page est l'antidote au scepticisme."
        photo={photos.heroTeamSenegal}
        photoAlt="Équipe en mission au Sénégal"
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Impact" }]}
      />

      <Impact />

      <VideoManifesto />

      {/* Section "La Trace" — répertoire détaillé */}
      <section className="bg-linen py-24 md:py-32">
        <Container>
          <div className="max-w-3xl mb-16">
            <p className="eyebrow">La trace</p>
            <h2 className="font-display mt-5 text-[clamp(2.4rem,5vw,3.8rem)] leading-[1.05] text-ink">
              Chaque action,
              <br />
              une <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>adresse</em>.
            </h2>
            <p className="mt-6 text-[17px] leading-[1.7] text-ink-soft">
              Les autres associations parlent. Nous, on laisse une adresse. Voici le
              répertoire de ce qui existe encore aujourd'hui grâce à vous.
            </p>
          </div>

          <ul className="divide-y divide-ink/10 border-t border-ink/10">
            {TRACES.map((t) => (
              <li
                key={t.title}
                className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center"
              >
                <div className="md:col-span-3">
                  <figure className="relative aspect-[4/3] overflow-hidden bg-ink/5">
                    <Image
                      src={t.photo}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover"
                    />
                  </figure>
                </div>
                <div className="md:col-span-6">
                  <p className="font-display text-[10px] uppercase tracking-[0.22em] text-ocre">
                    {t.date}
                  </p>
                  <h3 className="font-display mt-2 text-[24px] md:text-[26px] leading-tight text-ink">
                    {t.title}
                  </h3>
                  <p className="mt-1 text-[12.5px] uppercase tracking-[0.16em] text-ink-soft/70">
                    {t.location}
                  </p>
                </div>
                <div className="md:col-span-3">
                  <p className="text-[14px] leading-[1.65] text-ink-soft">
                    {t.detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Transparency />

      {/* CTA final */}
      <section className="bg-ink-night text-linen py-20 md:py-28">
        <Container className="text-center">
          <p className="eyebrow text-copper">Et vous ?</p>
          <h2 className="font-display mt-5 text-[clamp(2.4rem,5vw,3.8rem)] leading-[1.05] text-linen max-w-2xl mx-auto">
            Quelle <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>trace</em>
            <br />
            voulez-vous laisser ?
          </h2>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button href="/faire-un-don" variant="primary" arrow>
              Faire un don
            </Button>
            <Button href="/s-engager" variant="outline" arrow>
              Toutes les façons d'agir
            </Button>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
