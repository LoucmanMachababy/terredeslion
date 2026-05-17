import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ArrowRight } from "@/components/ui/Icons";
import { upcomingEvents } from "@/lib/events";
import { photos } from "@/lib/media";

const NEXT_EVENTS = upcomingEvents().slice(0, 2);

/**
 * Teaser des prochains événements — affiché sur la home pour montrer
 * que l'association est vivante et active.
 */
export function UpcomingTeaser() {
  if (NEXT_EVENTS.length === 0) return null;

  return (
    <section className="bg-sand py-24 md:py-32">
      <Container>
        <div className="flex items-end justify-between mb-12 md:mb-16">
          <header className="max-w-2xl">
            <p className="eyebrow">Prochains rendez-vous</p>
            <h2 className="font-display mt-5 text-[clamp(2.4rem,5vw,3.8rem)] leading-[1.05] text-ink">
              Ce qui s'<em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>annonce</em>.
            </h2>
          </header>
          <Link
            href="/evenements"
            className="hidden md:inline-flex items-center gap-2 text-[13px] font-medium text-ink link-underline group"
          >
            <span>Tout l'agenda</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {NEXT_EVENTS.map((e) => (
            <Link
              key={e.slug}
              href={`/evenements/${e.slug}`}
              className="group block"
            >
              <figure className="relative aspect-[16/10] overflow-hidden bg-ink">
                <Image
                  src={photos[e.cover]}
                  alt={e.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-night/40 to-transparent" />
                <span className="absolute top-4 left-4 text-[10.5px] uppercase tracking-[0.22em] px-2.5 py-1 bg-ocre text-linen">
                  À venir
                </span>
              </figure>
              <div className="mt-5">
                <p className="eyebrow">{e.category}</p>
                <h3 className="font-display mt-2 text-[24px] md:text-[26px] leading-tight text-ink group-hover:text-ocre-deep transition-colors">
                  {e.title}
                </h3>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12.5px] uppercase tracking-[0.16em] text-ink-soft/70">
                  <span>{e.date}</span>
                  <span className="opacity-50">·</span>
                  <span>{e.location}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 md:hidden text-center">
          <Link
            href="/evenements"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-ink link-underline"
          >
            <span>Tout l'agenda</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
