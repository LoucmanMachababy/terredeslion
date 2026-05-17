import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { ArrowRight } from "@/components/ui/Icons";
import { getActionsByRegion } from "@/lib/actions";
import { photos } from "@/lib/media";

export const metadata: Metadata = {
  title: "Actions en France — La Terre des Lions",
  description:
    "Maraudes, colis alimentaires, Ramadan solidaire : la solidarité de proximité, depuis Vénissieux.",
};

const ACTIONS_FR = getActionsByRegion("France");

export default function FrancePage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Nos actions — France"
        title={
          <>
            Là où nous sommes
            <br />
            <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>nés</em>.
          </>
        }
        intro="Vénissieux, Lyon, la région. Maraudes hebdomadaires, colis mensuels, Ramadan solidaire : la solidarité de proximité, sans bureaucratie."
        photo={photos.maraudeFountain}
        photoAlt="Bénévoles en maraude à Lyon"
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "Nos actions", href: "/nos-actions" },
          { label: "France" },
        ]}
      />

      <section className="bg-linen py-24 md:py-32">
        <Container>
          <div className="space-y-16 md:space-y-24">
            {ACTIONS_FR.map((a, i) => (
              <article
                key={a.slug}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div className={`lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                  <figure className="relative aspect-[16/10] overflow-hidden bg-ink/5">
                    <Image
                      src={photos[a.photo]}
                      alt={a.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-cover"
                    />
                  </figure>
                </div>
                <div className="lg:col-span-5">
                  <p className="eyebrow text-savane">{a.region}</p>
                  <h3 className="font-display mt-4 text-[clamp(2rem,3.5vw,2.8rem)] leading-tight text-ink">
                    {a.title}
                  </h3>
                  <p className="mt-5 text-[16px] leading-[1.7] text-ink-soft max-w-md">
                    {a.shortDesc}
                  </p>
                  <Link
                    href={`/nos-actions/${a.slug}`}
                    className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-ink link-underline group"
                  >
                    <span>Découvrir cette action</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
