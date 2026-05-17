import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { ArrowRight } from "@/components/ui/Icons";
import { upcomingEvents, pastEvents, type EventItem } from "@/lib/events";
import { photos } from "@/lib/media";

export const metadata: Metadata = {
  title: "Événements & vie associative — La Terre des Lions",
  description:
    "Galas, ventes solidaires, voyages humanitaires, stands. Toutes les dates à venir et les moments marquants de l'association.",
};

const UPCOMING = upcomingEvents();
const PAST = pastEvents();

export default function EvenementsPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Vie associative"
        title={
          <>
            Les rendez-vous
            <br />
            de l'<em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>année</em>.
          </>
        }
        intro="Galas, ventes solidaires, voyages humanitaires, stands de quartier. Une association se voit à ses moments collectifs — voici les nôtres."
        photo={photos.galaTeam}
        photoAlt="Soirée de gala de l'association"
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Événements" }]}
      />

      {/* Agenda à venir */}
      <section className="bg-linen py-24 md:py-32">
        <Container>
          <header className="max-w-3xl mb-12 md:mb-16">
            <p className="eyebrow">Agenda</p>
            <h2 className="font-display mt-5 text-[clamp(2.4rem,5vw,3.8rem)] leading-[1.05] text-ink">
              À <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>venir</em>.
            </h2>
            <p className="mt-6 max-w-xl text-[17px] leading-[1.7] text-ink-soft">
              Tous les rendez-vous publics où vous pouvez nous rejoindre.
              Bénévoles, donateurs, curieux : tout le monde est bienvenu.
            </p>
          </header>

          {UPCOMING.length === 0 ? (
            <p className="text-ink-soft italic">Aucun événement public annoncé pour le moment.</p>
          ) : (
            <ul className="space-y-6 md:space-y-8">
              {UPCOMING.map((e) => (
                <UpcomingCard key={e.slug} event={e} />
              ))}
            </ul>
          )}
        </Container>
      </section>

      {/* Événements passés */}
      <section className="bg-sand py-24 md:py-32">
        <Container>
          <header className="max-w-3xl mb-12 md:mb-16">
            <p className="eyebrow">Archives</p>
            <h2 className="font-display mt-5 text-[clamp(2.4rem,5vw,3.8rem)] leading-[1.05] text-ink">
              Ce qu'on a déjà
              <br />
              <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>tenu</em>.
            </h2>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {PAST.map((e) => (
              <PastCard key={e.slug} event={e} />
            ))}
          </div>
        </Container>
      </section>

      {/* CTA newsletter */}
      <section className="bg-ink-night text-linen py-20 md:py-28">
        <Container size="narrow" className="text-center">
          <p className="eyebrow text-copper">Ne ratez rien</p>
          <h2 className="font-display mt-5 text-[clamp(2rem,4vw,3rem)] leading-[1.05] text-linen">
            Restez prévenu
            <br />
            de nos prochains{" "}
            <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>rendez-vous</em>.
          </h2>
          <p className="mt-6 text-[15.5px] leading-[1.7] text-linen/70 max-w-md mx-auto">
            Une newsletter par trimestre, pas plus. Les dates importantes,
            les nouveaux projets, les besoins concrets.
          </p>
          <form className="mt-10 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              required
              placeholder="votre.email@exemple.com"
              className="flex-1 px-4 py-3.5 bg-linen/5 border border-linen/20 text-linen placeholder:text-linen/40 outline-none focus:border-ocre transition-colors"
            />
            <button
              type="submit"
              className="px-6 py-3.5 bg-ocre text-linen text-sm font-medium tracking-wide hover:bg-ocre-deep transition-colors"
            >
              S'inscrire
            </button>
          </form>
        </Container>
      </section>
    </SiteShell>
  );
}

function UpcomingCard({ event }: { event: EventItem }) {
  return (
    <li>
      <Link
        href={`/evenements/${event.slug}`}
        className="group grid grid-cols-1 md:grid-cols-12 bg-cream border border-ink/10 overflow-hidden hover:border-ink/20 transition-colors"
      >
        <figure className="md:col-span-5 relative aspect-[16/10] md:aspect-auto md:min-h-[280px] overflow-hidden">
          <Image
            src={photos[event.cover]}
            alt={event.title}
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute top-4 left-4 text-[10.5px] uppercase tracking-[0.22em] px-2.5 py-1 bg-ocre text-linen">
            À venir
          </span>
        </figure>
        <div className="md:col-span-7 p-6 md:p-10 flex flex-col justify-center">
          <p className="eyebrow">{event.category}</p>
          <h3 className="font-display mt-3 text-[26px] md:text-[32px] leading-tight text-ink">
            {event.title}
          </h3>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[12.5px] uppercase tracking-[0.16em] text-ink-soft/70">
            <span>{event.date}</span>
            <span className="opacity-50">·</span>
            <span>{event.location}</span>
          </div>
          <p className="mt-5 text-[15.5px] leading-[1.7] text-ink-soft max-w-xl">
            {event.summary}
          </p>
          <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium text-ink link-underline">
            <span>{event.cta?.label ?? "En savoir plus"}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </li>
  );
}

function PastCard({ event }: { event: EventItem }) {
  return (
    <Link href={`/evenements/${event.slug}`} className="group block">
      <figure className="relative aspect-[16/10] overflow-hidden bg-ink/5">
        <Image
          src={photos[event.cover]}
          alt={event.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 text-[10.5px] uppercase tracking-[0.22em] px-2.5 py-1 bg-ink-night/80 text-linen backdrop-blur-sm">
          {event.category}
        </span>
      </figure>
      <div className="mt-5">
        <p className="eyebrow">{event.date}</p>
        <h3 className="font-display mt-2 text-[24px] leading-tight text-ink group-hover:text-ocre-deep transition-colors">
          {event.title}
        </h3>
        <p className="mt-2 text-[14.5px] leading-[1.65] text-ink-soft max-w-md">
          {event.summary}
        </p>
        {event.outcomes && (
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-[12px] uppercase tracking-[0.14em] text-ink-soft/70">
            {event.outcomes.slice(0, 2).map((o) => (
              <li key={o.label}>
                <span className="text-ocre font-medium">{o.value}</span>{" "}
                <span>{o.label}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Link>
  );
}
