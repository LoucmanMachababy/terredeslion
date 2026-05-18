import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { ArrowDown } from "@/components/ui/Icons";
import { photos } from "@/lib/media";

const STATS = [
  { value: "90 000+", label: "repas distribués" },
  { value: "20+", label: "puits construits" },
  { value: "100 000+", label: "fournitures scolaires" },
  { value: "15", label: "orphelins parrainés / mois" },
];

export function Hero() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-ink-night text-linen">
      {/* Background photo */}
      <div className="absolute inset-0">
        <Image
          src={photos.heroTeamSenegal}
          alt="Équipe de La Terre des Lions entourée d'enfants au Sénégal"
          fill
          priority
          sizes="100vw"
          className="object-cover ken-burns"
        />
        {/* Dégradés stratifiés pour la lisibilité */}
        <div className="absolute inset-0 bg-ink-night/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-night/40 via-transparent to-ink-night/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-night/55 via-ink-night/15 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-10 min-h-[100svh] flex flex-col">
        <div className="flex-1 flex items-center pt-24 sm:pt-28 lg:pt-32">
          <div className="max-w-3xl">
            <p className="eyebrow text-ocre">
              Association humanitaire — Depuis 2020
            </p>

            <h1 className="font-display mt-5 sm:mt-6 text-[clamp(2.8rem,9vw,6.5rem)] leading-[0.95] font-light">
              Une terre.
              <br />
              Des{" "}
              <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>
                lions
              </em>
              .
              <br />
              Une promesse{" "}
              <span className="relative inline-block">
                tenue
                <span
                  aria-hidden
                  className="absolute left-0 right-0 -bottom-1 h-px bg-copper/80"
                />
              </span>
              .
            </h1>

            <p className="mt-6 sm:mt-8 max-w-xl text-[15px] sm:text-base md:text-lg leading-relaxed text-linen/85">
              De Vénissieux au Sénégal, nous transformons la solidarité en traces
              durables&nbsp;: un repas, un puits, une école, une vie.
            </p>

            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4">
              <Button href="/faire-un-don" variant="primary" arrow className="w-full sm:w-auto justify-center sm:justify-start">
                Faire un don
              </Button>
              <Button href="/nos-actions" variant="outline" arrow className="w-full sm:w-auto justify-center sm:justify-start">
                Découvrir nos actions
              </Button>
            </div>
          </div>
        </div>

        {/* Bandeau impact */}
        <div className="pb-8 sm:pb-10 md:pb-14">
          <div className="border-t border-linen/15 pt-5 sm:pt-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-5 md:gap-x-10 md:gap-y-0">
              {STATS.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`flex flex-col gap-1 md:px-4 ${
                    i > 0 ? "md:border-l md:border-linen/15" : ""
                  }`}
                >
                  <span className="font-display text-xl sm:text-2xl md:text-[28px] text-linen tracking-tight whitespace-nowrap">
                    {stat.value}
                  </span>
                  <span className="text-[10.5px] sm:text-[11.5px] md:text-xs uppercase tracking-[0.14em] sm:tracking-[0.16em] text-linen/65">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Indicateur scroll — caché mobile/tablette pour ne pas chevaucher le bandeau */}
        <div className="hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-linen/55">
          <span className="text-[10px] uppercase tracking-[0.24em]">Faites défiler</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
