"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { photos } from "@/lib/media";

const STATS = [
  {
    value: "90 000+",
    label: "repas distribués",
    sub: "Maraudes, colis, distributions du Ramadan",
    photo: photos.maraudePrep,
  },
  {
    value: "20+",
    label: "puits construits",
    sub: "Sénégal, Mali — accès à l'eau potable",
    photo: photos.imamSenegal,
  },
  {
    value: "100 000+",
    label: "fournitures scolaires",
    sub: "Cartables, manuels, uniformes",
    photo: photos.childrenGroup,
  },
  {
    value: "15",
    label: "orphelins parrainés / mois",
    sub: "Éducation, santé, foyer",
    photo: photos.orphanageGroup,
  },
];

const TIMELINE = [
  { year: "2020", label: "Naissance — Vénissieux", detail: "Premières maraudes pendant le confinement." },
  { year: "2021", label: "1ère mission Afrique", detail: "Distribution alimentaire au Sénégal." },
  { year: "2022", label: "Premier puits", detail: "Région de Tambacounda." },
  { year: "2023", label: "École de Diawara", detail: "Rénovation et fournitures." },
  { year: "2024", label: "Échographe Kounghany", detail: "Don à l'hôpital local." },
  { year: "2026", label: "Ramadan 1000 colis", detail: "TODO familles soutenues sur 30 jours, France & Sénégal." },
];

export function Impact() {
  return (
    <section className="bg-ink-night text-linen py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <header className="max-w-3xl mb-16">
          <p className="eyebrow text-copper">Impact</p>
          <h2 className="font-display mt-5 text-[clamp(2.4rem,5vw,3.8rem)] leading-[1.05] text-linen">
            Pas un slogan.
            <br />
            Une{" "}
            <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>
              trace
            </em>
            .
          </h2>
          <p className="mt-6 max-w-xl text-[17px] leading-[1.7] text-linen/70">
            Cinq ans de terrain. Des chiffres, des lieux, des dates — vérifiables.
          </p>
        </header>

        {/* Grands chiffres */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 md:gap-x-8 md:gap-y-0">
          {STATS.map((stat, i) => (
            <article
              key={stat.label}
              className={`flex flex-col gap-5 md:px-6 ${
                i > 0 ? "md:border-l md:border-linen/12" : ""
              }`}
            >
              <CountUp value={stat.value} />
              <div>
                <p className="text-[14px] uppercase tracking-[0.16em] text-linen">
                  {stat.label}
                </p>
                <p className="mt-1.5 text-[12.5px] text-linen/55 leading-relaxed">
                  {stat.sub}
                </p>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden bg-linen/5 mt-2">
                <Image
                  src={stat.photo}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 50vw, 22vw"
                  className="object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-ink-night/20" />
              </div>
            </article>
          ))}
        </div>

        {/* Timeline horizontale (desktop) / verticale (mobile) */}
        <div className="mt-20 sm:mt-24">
          <div className="flex items-center justify-between mb-6 sm:mb-8">
            <p className="eyebrow text-copper">Cinq années, six étapes</p>
            <p className="lg:hidden text-[10.5px] uppercase tracking-[0.18em] text-linen/45 italic">
              ← Faites glisser
            </p>
          </div>
          <div className="relative overflow-x-auto no-scrollbar -mx-5 sm:-mx-6 lg:-mx-10 px-5 sm:px-6 lg:px-10 pb-2">
            <div className="relative min-w-[760px] lg:min-w-0 grid grid-cols-6 gap-4">
              {/* Ligne horizontale */}
              <div
                aria-hidden
                className="absolute left-0 right-0 top-[34px] h-px bg-linen/15"
              />
              {TIMELINE.map((step) => (
                <div key={step.year} className="relative pt-[68px]">
                  {/* Point */}
                  <span
                    aria-hidden
                    className="absolute top-[28px] left-0 w-3 h-3 rounded-full bg-ocre ring-4 ring-ink-night"
                  />
                  <p className="font-display text-xl sm:text-2xl text-linen">{step.year}</p>
                  <p className="mt-1 text-[13px] text-linen/85 font-medium">
                    {step.label}
                  </p>
                  <p className="mt-1 text-[12px] text-linen/55 leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * CountUp — animation déclenchée à l'entrée dans le viewport.
 * Conserve les caractères non-numériques (espaces, +).
 */
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value.replace(/\d/g, "0"));
  const fired = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !fired.current) {
            fired.current = true;
            animate();
          }
        });
      },
      { threshold: 0.4 },
    );
    obs.observe(node);
    return () => obs.disconnect();

    function animate() {
      const target = parseInt(value.replace(/\D/g, ""), 10) || 0;
      const suffix = value.includes("+") ? "+" : "";
      const duration = 1400;
      const start = performance.now();
      const formatter = new Intl.NumberFormat("fr-FR");

      function tick(now: number) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = Math.round(eased * target);
        setDisplay(formatter.format(current) + suffix);
        if (t < 1) requestAnimationFrame(tick);
        else setDisplay(value);
      }
      requestAnimationFrame(tick);
    }
  }, [value]);

  return (
    <span
      ref={ref}
      className="font-display text-[clamp(2rem,7vw,4rem)] leading-none tracking-tight text-linen whitespace-nowrap"
    >
      {display}
    </span>
  );
}
