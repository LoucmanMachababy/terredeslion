import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/Icons";
import { photos } from "@/lib/media";

export function Manifeste() {
  return (
    <section className="bg-sand py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Colonne texte */}
          <div className="lg:col-span-7 lg:pt-8">
            <p className="eyebrow">Notre histoire</p>

            <h2 className="font-display mt-5 text-[clamp(2.4rem,5vw,3.8rem)] leading-[1.05] text-ink">
              Né d'un confinement,
              <br />
              <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>
                debout
              </em>{" "}
              depuis.
            </h2>

            <div className="mt-8 max-w-xl space-y-5 text-[17px] leading-[1.7] text-ink-soft">
              <p>
                Avril 2020. Vénissieux est confinée. Dans la nuit, deux amis chargent
                leur voiture de repas chauds et partent à la rencontre des invisibles.
              </p>
              <p>
                Cinq ans plus tard, La Terre des Lions est devenue un mouvement. Des
                maraudes lyonnaises sont nées les distributions du Ramadan, les voyages
                humanitaires en Afrique de l'Ouest, des puits, une école rénovée à
                Diawara, un échographe livré à l'hôpital de Kounghany.
              </p>
              <p className="text-ink font-medium">
                Nous ne croyons pas aux discours. Nous croyons aux preuves : un repas
                servi, un enfant scolarisé, une mère soignée.
              </p>
            </div>

            <div className="mt-10">
              <Link
                href="/notre-histoire"
                className="inline-flex items-center gap-2 text-[14px] font-medium text-ink link-underline group"
              >
                <span>Lire l'histoire complète</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Diptyque vertical */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4 lg:gap-6">
              <figure className="relative aspect-[4/5] lg:aspect-[5/6] overflow-hidden bg-ink/5">
                <Image
                  src={photos.founderMoussa}
                  alt="Portrait studio de Moussa Ba, co-fondateur"
                  fill
                  sizes="(max-width: 1024px) 50vw, 35vw"
                  className="object-cover object-top"
                />
                {/* Dégradé bas pour lisibilité de la légende */}
                <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink-night/85 via-ink-night/30 to-transparent" />
                <figcaption className="absolute bottom-3 left-3 sm:left-4 right-3 text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-linen">
                  Moussa Ba — Co-fondateur
                </figcaption>
              </figure>
              <figure className="relative aspect-[4/5] lg:aspect-[5/6] overflow-hidden bg-ink/5">
                <Image
                  src={photos.maraudePrep}
                  alt="Préparation des barquettes pour la maraude"
                  fill
                  sizes="(max-width: 1024px) 50vw, 35vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink-night/85 via-ink-night/30 to-transparent" />
                <figcaption className="absolute bottom-3 left-3 sm:left-4 right-3 text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-linen">
                  Vénissieux — Maraude solidaire
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
