import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { ArrowRight } from "@/components/ui/Icons";
import { ACTIONS, getActionsByRegion } from "@/lib/actions";
import { photos } from "@/lib/media";

export const metadata: Metadata = {
  title: "Nos actions — La Terre des Lions",
  description:
    "Sept axes d'engagement, deux territoires, une seule règle : laisser quelque chose qui tient après nous.",
};

const FRANCE = getActionsByRegion("France");
const AFRIQUE = getActionsByRegion("Afrique");

export default function NosActionsPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Nos actions"
        title={
          <>
            Le geste,
            <br />
            puis la <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>trace</em>.
          </>
        }
        intro="Sept axes d'engagement, déployés depuis Vénissieux jusqu'aux villages du Sahel. Chaque action documentée, chaque résultat publié."
        photo={photos.heroTeamSenegal}
        photoAlt="Équipe de La Terre des Lions en mission au Sénégal"
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Nos actions" }]}
      />

      {/* Bloc France */}
      <section className="bg-linen py-24 md:py-32">
        <Container>
          <RegionHeader
            region="France"
            tag="Vénissieux · Lyon · Région"
            title={
              <>
                En <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>France</em>.
              </>
            }
            intro="Là où nous sommes nés. Maraudes, colis, distributions du Ramadan : la solidarité de proximité, sans bureaucratie."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 mt-12">
            {FRANCE.map((a) => (
              <ActionCard key={a.slug} action={a} />
            ))}
          </div>
        </Container>
      </section>

      {/* Bloc Afrique */}
      <section className="bg-sand py-24 md:py-32">
        <Container>
          <RegionHeader
            region="Afrique"
            tag="Sénégal · Mali · Mauritanie"
            title={
              <>
                En <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>Afrique</em>{" "}
                de l'Ouest.
              </>
            }
            intro="Eau, école, santé, parrainage. Quatre piliers durables, déployés village par village avec les communautés locales."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mt-12">
            {AFRIQUE.map((a) => (
              <ActionCard key={a.slug} action={a} />
            ))}
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}

function RegionHeader({
  region,
  tag,
  title,
  intro,
}: {
  region: "France" | "Afrique";
  tag: string;
  title: React.ReactNode;
  intro: string;
}) {
  const accent = region === "Afrique" ? "bg-ocre" : "bg-savane";
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
      <div className="lg:col-span-7">
        <div className="flex items-center gap-3">
          <span className={`${accent} w-8 h-px`} />
          <p className="eyebrow">{region} — {tag}</p>
        </div>
        <h2 className="font-display mt-5 text-[clamp(2.4rem,5vw,4rem)] leading-[1.05] text-ink">
          {title}
        </h2>
      </div>
      <div className="lg:col-span-5">
        <p className="text-[16px] leading-[1.7] text-ink-soft max-w-md">{intro}</p>
      </div>
    </div>
  );
}

function ActionCard({ action }: { action: typeof ACTIONS[number] }) {
  return (
    <Link
      href={`/nos-actions/${action.slug}`}
      className="group block"
    >
      <figure className="relative aspect-[4/5] overflow-hidden bg-ink">
        <Image
          src={photos[action.photo]}
          alt={action.title}
          fill
          sizes="(max-width: 768px) 100vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-night/85 via-ink-night/15 to-transparent" />
        <span className="absolute top-4 left-4 text-[10.5px] uppercase tracking-[0.22em] text-linen/85 px-2.5 py-1 backdrop-blur-sm bg-ink-night/35">
          {action.region}
        </span>
        <figcaption className="absolute inset-x-0 bottom-0 p-5 md:p-6 text-linen">
          <h3 className="font-display text-[22px] md:text-[24px] leading-tight">
            {action.title}
          </h3>
          <p className="mt-2 text-[12.5px] leading-relaxed text-linen/75 max-w-[28ch]">
            {action.shortDesc}
          </p>
          <span className="mt-3 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-linen/85 opacity-0 -translate-x-2 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-x-0">
            <span>En savoir plus</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </figcaption>
      </figure>
    </Link>
  );
}
