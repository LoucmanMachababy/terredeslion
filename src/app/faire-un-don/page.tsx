"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { HelloAssoEmbed } from "@/components/ui/HelloAssoEmbed";
import { photos } from "@/lib/media";
import { HELLOASSO } from "@/lib/links";

const FORMULAIRES = [
  {
    id: "projets" as const,
    title: "Soutenir nos projets",
    sub: "Don ponctuel ou récurrent",
    desc: "École de Diawara, puits, missions, maraudes : votre don abonde le pot commun des projets en cours.",
    url: HELLOASSO.projets,
  },
  {
    id: "parrainage" as const,
    title: "Parrainer un orphelin",
    sub: "Engagement mensuel",
    desc: "30€/mois pour un enfant identifié. Suivi trimestriel par photos et nouvelles.",
    url: HELLOASSO.parrainageOrphelin,
  },
];

const PROOFS = [
  { value: "78%", label: "des dons vont au terrain" },
  { value: "66%", label: "de réduction d'impôt" },
  { value: "48h", label: "envoi du reçu fiscal" },
];

export default function FaireUnDonPage() {
  const [active, setActive] = useState<(typeof FORMULAIRES)[number]["id"]>(
    "projets",
  );
  const current = FORMULAIRES.find((f) => f.id === active)!;

  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Faire un don"
          title={
            <>
              Chaque euro,
              <br />
              une <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>trace</em>.
            </>
          }
          intro="Don sécurisé via HelloAsso. Reçu fiscal envoyé automatiquement — 66% de votre don est déductible."
          photo={photos.childrenGroup}
          photoAlt="Enfants bénéficiaires de l'association"
          crumbs={[{ label: "Accueil", href: "/" }, { label: "Faire un don" }]}
        />

        {/* Choix du formulaire */}
        <section className="bg-linen py-16 md:py-20 border-b border-ink/5">
          <Container>
            <p className="eyebrow mb-6">Que souhaitez-vous soutenir ?</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
              {FORMULAIRES.map((f) => {
                const isActive = f.id === active;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setActive(f.id)}
                    className={`text-left p-6 md:p-7 border transition-all duration-200 ${
                      isActive
                        ? "border-ocre bg-ocre/5"
                        : "border-ink/15 bg-linen hover:border-ink/30"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`mt-1 w-4 h-4 rounded-full border-2 flex-shrink-0 transition-colors ${
                          isActive
                            ? "border-ocre bg-ocre"
                            : "border-ink/30 bg-transparent"
                        }`}
                      />
                      <div>
                        <p className="font-display text-[22px] md:text-[24px] text-ink leading-tight">
                          {f.title}
                        </p>
                        <p className="text-[11.5px] uppercase tracking-[0.16em] text-ocre mt-1">
                          {f.sub}
                        </p>
                        <p className="mt-3 text-[14.5px] leading-[1.65] text-ink-soft">
                          {f.desc}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </Container>
        </section>

        {/* Iframe HelloAsso + aside réassurance */}
        <section className="bg-linen py-12 md:py-16">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-8">
                <div className="bg-cream border border-ink/10 overflow-hidden shadow-[0_2px_24px_-12px_rgba(28,26,23,0.18)]">
                  <div className="px-5 py-3 border-b border-ink/10 flex items-center justify-between bg-sand">
                    <p className="text-[11.5px] uppercase tracking-[0.16em] text-ink-soft">
                      Paiement sécurisé · HelloAsso
                    </p>
                    <a
                      href={current.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11.5px] uppercase tracking-[0.16em] text-ocre link-underline"
                    >
                      Ouvrir en plein écran ↗
                    </a>
                  </div>
                  <HelloAssoEmbed
                    key={current.id}
                    url={current.url}
                    title={`Formulaire — ${current.title}`}
                    initialHeight={900}
                  />
                </div>
              </div>

              <aside className="lg:col-span-4 lg:pl-2">
                <p className="eyebrow">Votre confiance</p>
                <h3 className="font-display mt-4 text-[24px] leading-tight text-ink">
                  Trois certitudes
                  <br />
                  avant de donner.
                </h3>

                <ul className="mt-8 space-y-6">
                  {PROOFS.map((p) => (
                    <li
                      key={p.label}
                      className="border-b border-ink/10 pb-5 last:border-b-0"
                    >
                      <p className="font-display text-[clamp(2rem,3.5vw,2.6rem)] leading-none text-ocre">
                        {p.value}
                      </p>
                      <p className="mt-2 text-[12.5px] uppercase tracking-[0.16em] text-ink-soft">
                        {p.label}
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="mt-10 p-5 bg-sand">
                  <p className="font-display text-[18px] text-ink leading-tight">
                    Une question ?
                  </p>
                  <p className="mt-2 text-[13px] text-ink-soft leading-relaxed">
                    Notre équipe répond sous 48h.
                  </p>
                  <Link
                    href="/contact"
                    className="mt-3 inline-block text-[13px] font-medium text-ink link-underline"
                  >
                    Nous écrire →
                  </Link>
                </div>

                <div className="mt-6">
                  <Link
                    href="/transparence"
                    className="text-[13px] uppercase tracking-[0.16em] text-ink-soft link-underline"
                  >
                    Comment sont utilisés les dons ?
                  </Link>
                </div>
              </aside>
            </div>
          </Container>
        </section>

        {/* Photo de réassurance */}
        <section className="relative h-[55svh] overflow-hidden">
          <Image
            src={photos.heroChildPortrait}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-ink-night/60" />
          <Container className="relative h-full flex items-center">
            <div className="max-w-2xl text-linen">
              <p className="eyebrow text-copper">Notre engagement</p>
              <p className="font-display mt-5 text-[clamp(1.8rem,3.5vw,2.6rem)] leading-tight">
                Nous publions chaque année la répartition exacte de chaque euro
                reçu — projet par projet, ligne par ligne.
              </p>
              <Link
                href="/transparence"
                className="mt-6 inline-block text-[13px] uppercase tracking-[0.18em] text-linen link-underline"
              >
                Lire le rapport de transparence
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
