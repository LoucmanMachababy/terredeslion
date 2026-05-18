import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Transparency } from "@/components/sections/Transparency";
import { photos } from "@/lib/media";

export const metadata: Metadata = {
  title: "Transparence — La Terre des Lions",
  description:
    "Comptes annuels, répartition des dons, gouvernance. La transparence n'est pas une promesse — c'est une preuve écrite.",
};

const COMPTES = [
  {
    year: "2025",
    revenue: "TODO €",
    fieldShare: "TODO %",
    highlight: "TODO — exercice 2025 à compléter (gala 5 ans, préparation Ramadan 1000 colis).",
    href: "#",
  },
  {
    year: "2024",
    revenue: "187 000 €",
    fieldShare: "78 %",
    highlight: "École de Diawara phase 1, Échographe Kounghany.",
    href: "#",
  },
  {
    year: "2023",
    revenue: "142 000 €",
    fieldShare: "76 %",
    highlight: "Premier engagement majeur sur l'éducation à Diawara.",
    href: "#",
  },
  {
    year: "2022",
    revenue: "94 000 €",
    fieldShare: "74 %",
    highlight: "Premier puits livré à Tambacounda.",
    href: "#",
  },
];

const GOVERNANCE = [
  {
    role: "Conseil d'administration",
    body: "5 membres élus par l'assemblée générale annuelle. Mandat de 2 ans renouvelable.",
  },
  {
    role: "Bureau",
    body: "Président, trésorier, secrétaire — élus parmi les administrateurs. Responsabilités définies dans les statuts.",
  },
  {
    role: "Audit comptable",
    body: "Comptes vérifiés annuellement par un expert-comptable indépendant. Rapport joint aux comptes annuels.",
  },
  {
    role: "Assemblée générale",
    body: "Ouverte à tous les adhérents. Vote des comptes, du rapport moral, et des grandes orientations.",
  },
];

export default function TransparencePage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Transparence"
        title={
          <>
            Pas une{" "}
            <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>promesse</em>.
            <br />
            Une preuve écrite.
          </>
        }
        intro="Nous publions chaque année la répartition exacte des dons reçus, projet par projet. Comptes annuels, gouvernance, conventions de partenariat — tout est consultable."
        photo={photos.maraudePrep}
        photoAlt="Préparation des distributions"
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Transparence" }]}
      />

      <Transparency />

      {/* Comptes annuels */}
      <section className="bg-sand py-20 md:py-28">
        <Container>
          <div className="max-w-3xl mb-16">
            <p className="eyebrow">Comptes annuels</p>
            <h2 className="font-display mt-5 text-[clamp(2.2rem,4.5vw,3.4rem)] leading-[1.05] text-ink">
              Chaque année,
              <br />
              <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>
                publiés
              </em>{" "}
              en intégralité.
            </h2>
          </div>

          <ul className="divide-y divide-ink/10 border-t border-ink/10">
            {COMPTES.map((c) => (
              <li
                key={c.year}
                className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
              >
                <div className="md:col-span-2">
                  <p className="font-display text-[clamp(3rem,6vw,4.2rem)] leading-none text-ocre">
                    {c.year}
                  </p>
                </div>
                <div className="md:col-span-3">
                  <p className="text-[12px] uppercase tracking-[0.16em] text-ink-soft/65">
                    Recettes
                  </p>
                  <p className="font-display text-[24px] text-ink mt-1">
                    {c.revenue}
                  </p>
                </div>
                <div className="md:col-span-2">
                  <p className="text-[12px] uppercase tracking-[0.16em] text-ink-soft/65">
                    Au terrain
                  </p>
                  <p className="font-display text-[24px] text-ink mt-1">
                    {c.fieldShare}
                  </p>
                </div>
                <div className="md:col-span-3 text-[14px] text-ink-soft leading-[1.65]">
                  {c.highlight}
                </div>
                <div className="md:col-span-2 md:text-right">
                  <Link
                    href={c.href}
                    className="text-[13px] uppercase tracking-[0.16em] text-ink link-underline"
                  >
                    Télécharger →
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Gouvernance */}
      <section className="bg-linen py-20 md:py-28">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <p className="eyebrow">Gouvernance</p>
              <h2 className="font-display mt-5 text-[clamp(2rem,4vw,3rem)] leading-[1.05] text-ink">
                Une association,
                <br />
                <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>
                  des règles
                </em>.
              </h2>
              <p className="mt-6 text-[16px] leading-[1.7] text-ink-soft max-w-md">
                Statuts publics, mandats encadrés, comptes audités. Le sérieux n'est
                pas un détail administratif — c'est la condition d'un engagement
                tenu sur la durée.
              </p>
              <Link
                href="#"
                className="mt-6 inline-block text-[13px] uppercase tracking-[0.18em] text-ink link-underline"
              >
                Télécharger les statuts
              </Link>
            </div>

            <div className="lg:col-span-7 space-y-8">
              {GOVERNANCE.map((g) => (
                <article key={g.role} className="border-t border-ink/15 pt-5">
                  <h3 className="font-display text-[22px] md:text-[24px] text-ink">
                    {g.role}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-ink-soft">
                    {g.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
