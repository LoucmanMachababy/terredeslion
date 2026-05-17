import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { ArrowRight } from "@/components/ui/Icons";
import { REPORTAGES } from "@/lib/reportages";
import { photos } from "@/lib/media";

export const metadata: Metadata = {
  title: "Reportages — La Terre des Lions",
  description:
    "Le journal éditorial de l'association. Récits de mission, carnets de route, portraits de terrain.",
};

const [featured, ...rest] = REPORTAGES;

export default function ReportagesPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Journal de bord"
        title={
          <>
            Reportages,
            <br />
            de <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>terrain</em>.
          </>
        }
        intro="Récits de mission, carnets de route, portraits. Le journal éditorial de l'association — sans filtre, sans rallonge."
        photo={photos.educationDiawara}
        photoAlt="Mission de l'équipe à Diawara"
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Reportages" }]}
      />

      {/* Article featured */}
      <section className="bg-linen py-20 md:py-28">
        <Container>
          <Link
            href={`/reportages/${featured.slug}`}
            className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            <figure className="lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-ink/5">
              <Image
                src={photos[featured.cover]}
                alt={featured.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </figure>
            <div className="lg:col-span-5">
              <p className="eyebrow">
                À la une — {featured.category} · {featured.date}
              </p>
              <h2 className="font-display mt-5 text-[clamp(2rem,4vw,3.2rem)] leading-[1.1] text-ink">
                {featured.title}
              </h2>
              <p className="mt-5 text-[16px] leading-[1.7] text-ink-soft max-w-md">
                {featured.chapeau}
              </p>
              <div className="mt-8 flex items-center gap-5 text-[12px] uppercase tracking-[0.16em] text-ink-soft/70">
                <span>{featured.author}</span>
                <span className="opacity-50">·</span>
                <span>{featured.readingMinutes} min de lecture</span>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-ink link-underline">
                <span>Lire le reportage</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </Container>
      </section>

      {/* Liste des autres */}
      <section className="bg-sand py-20 md:py-28">
        <Container>
          <p className="eyebrow mb-10">Tous les reportages</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {rest.map((r) => (
              <Link
                key={r.slug}
                href={`/reportages/${r.slug}`}
                className="group block"
              >
                <figure className="relative aspect-[16/10] overflow-hidden bg-ink/5">
                  <Image
                    src={photos[r.cover]}
                    alt={r.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </figure>
                <div className="mt-6">
                  <p className="eyebrow">
                    {r.category} · {r.date}
                  </p>
                  <h3 className="font-display mt-3 text-[24px] md:text-[28px] leading-tight text-ink group-hover:text-ocre-deep transition-colors duration-200">
                    {r.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-ink-soft max-w-lg">
                    {r.chapeau}
                  </p>
                  <p className="mt-4 text-[12px] uppercase tracking-[0.16em] text-ink-soft/65">
                    {r.readingMinutes} min de lecture
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
