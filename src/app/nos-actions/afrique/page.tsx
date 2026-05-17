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
  title: "Actions en Afrique — La Terre des Lions",
  description:
    "Eau, école, santé, parrainage. Quatre piliers durables, déployés village par village avec les communautés locales.",
};

const ACTIONS_AF = getActionsByRegion("Afrique");

export default function AfriquePage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Nos actions — Afrique"
        title={
          <>
            Quatre piliers
            <br />
            <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>durables</em>.
          </>
        }
        intro="Sénégal, Mali, Mauritanie. Eau, école, santé, parrainage : nous nous inscrivons dans la durée, pas dans le coup d'éclat."
        photo={photos.heroChildPortrait}
        photoAlt="Portrait d'enfant en mission terrain"
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "Nos actions", href: "/nos-actions" },
          { label: "Afrique" },
        ]}
      />

      <section className="bg-linen py-24 md:py-32">
        <Container>
          <div className="space-y-16 md:space-y-24">
            {ACTIONS_AF.map((a, i) => (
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
                  <p className="eyebrow">{a.region}</p>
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
