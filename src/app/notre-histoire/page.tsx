import Image from "next/image";
import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { PullQuote } from "@/components/ui/PullQuote";
import { Founders } from "@/components/sections/Founders";
import { photos } from "@/lib/media";

export const metadata: Metadata = {
  title: "Notre histoire — La Terre des Lions",
  description:
    "Née à Vénissieux en 2020 d'une maraude solidaire, l'association est aujourd'hui un mouvement actif en France et en Afrique de l'Ouest.",
};

const CHAPTERS = [
  {
    year: "2020",
    title: "La nuit des premières maraudes",
    body: "Avril 2020. La France est confinée. Moussa et Yassine chargent leur voiture de barquettes chaudes et partent à la rencontre des sans-abri de Vénissieux. Pas de structure, pas de dossier de subvention. Juste un téléphone, des amis, et l'évidence qu'on ne pouvait pas rester chez soi.",
    photo: photos.maraudePrep,
  },
  {
    year: "2021",
    title: "Le premier voyage en Afrique",
    body: "Une mission de deux semaines au Sénégal. Distribution alimentaire dans plusieurs villages, premières rencontres avec des chefs religieux locaux, identification des besoins prioritaires. Au retour, une certitude : il faut s'inscrire dans la durée, pas dans le coup d'éclat.",
    photo: photos.villageGroup,
  },
  {
    year: "2022",
    title: "Premier puits, première trace",
    body: "Forage dans la région de Tambacounda. Pour la première fois, l'association laisse derrière elle un équipement permanent. C'est cette année-là que naît la formule interne : « le geste, puis la trace ».",
    photo: photos.imamSenegal,
  },
  {
    year: "2023",
    title: "L'école de Diawara",
    body: "Une école communautaire menace de tomber. L'équipe lance une collecte ciblée, organise un voyage avec une équipe de bénévoles, supervise les travaux. 240 enfants retrouvent une salle de classe digne, des fournitures, des manuels.",
    photo: photos.educationDiawara,
  },
  {
    year: "2024",
    title: "L'échographe de Kounghany",
    body: "Suite à un appel d'un médecin local, l'association finance et livre un échographe à l'hôpital de Kounghany. Premier équipement médical lourd. Suivi mensuel des consultations effectuées avec l'appareil.",
    photo: photos.orphanageFacade,
  },
  {
    year: "2026",
    title: "Le cap des 1000",
    body: "Ramadan 2026 : TODO colis distribués en France et au Sénégal — TODO bénévoles mobilisés. Cinq ans après les premières barquettes, la promesse n'a pas changé : seule l'échelle a grandi.",
    photo: photos.standRecruit,
  },
];

const VALUES = [
  { title: "Dignité", body: "Ne jamais filmer un visage sans regard. Ne jamais raconter une histoire pour la pitié." },
  { title: "Trace", body: "Une action n'est tenue que si elle laisse une preuve concrète. Un puits, une école, une consultation." },
  { title: "Proximité", body: "Le terrain commande. Les besoins remontent des gens, pas des plans stratégiques." },
  { title: "Transparence", body: "Comptes annuels publiés. Répartition d'1€ donné détaillée chaque année." },
];

export default function NotreHistoirePage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Notre histoire"
        title={
          <>
            Né d'un confinement,
            <br />
            <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>debout</em> depuis.
          </>
        }
        intro="Cinq ans, deux territoires, une seule règle : faire ce qu'on a dit qu'on ferait."
        photo={photos.heroChildPortrait}
        photoAlt="Portrait d'un enfant en uniforme vert au Sénégal"
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Notre histoire" }]}
      />

      {/* Chapitres */}
      <section className="bg-linen py-24 md:py-32">
        <Container>
          <div className="space-y-20 md:space-y-28">
            {CHAPTERS.map((c, i) => (
              <article
                key={c.year}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div className={`lg:col-span-6 ${i % 2 ? "lg:order-2" : ""}`}>
                  <figure className="relative aspect-[4/3] overflow-hidden bg-ink/5">
                    <Image
                      src={c.photo}
                      alt={c.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </figure>
                </div>
                <div className="lg:col-span-6">
                  <p className="font-display text-[clamp(3.5rem,7vw,5rem)] leading-none text-ocre">
                    {c.year}
                  </p>
                  <h3 className="font-display mt-4 text-[clamp(1.8rem,3.5vw,2.5rem)] leading-tight text-ink">
                    {c.title}
                  </h3>
                  <p className="mt-5 max-w-xl text-[16px] leading-[1.75] text-ink-soft">
                    {c.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Valeurs */}
      <section className="bg-sand py-24 md:py-32">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <p className="eyebrow">Nos valeurs</p>
              <h2 className="font-display mt-5 text-[clamp(2rem,4vw,3.2rem)] leading-[1.05] text-ink">
                Quatre principes,
                <br />
                <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>
                  non négociables
                </em>
                .
              </h2>
              <PullQuote attribution="Charte interne, 2022">
                Le bien fait dans la précipitation se défait. Le bien fait avec
                méthode laisse une trace.
              </PullQuote>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:pt-6">
              {VALUES.map((v, i) => (
                <div
                  key={v.title}
                  className="border-t border-ink/15 pt-5"
                >
                  <p className="font-display text-[10px] uppercase tracking-[0.2em] text-ocre">
                    0{i + 1}
                  </p>
                  <h3 className="mt-2 font-display text-[26px] text-ink">{v.title}</h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-ink-soft">
                    {v.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <Founders />
    </SiteShell>
  );
}
