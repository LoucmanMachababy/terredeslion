import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { ArrowRight } from "@/components/ui/Icons";
import { EVENTS, getEventBySlug, upcomingEvents, pastEvents } from "@/lib/events";
import { photos, videos, VIDEO_META } from "@/lib/media";

export function generateStaticParams() {
  return EVENTS.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata(
  props: PageProps<"/evenements/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const event = getEventBySlug(slug);
  if (!event) return { title: "Événement introuvable" };
  return {
    title: `${event.title} — La Terre des Lions`,
    description: event.summary,
    openGraph: {
      title: event.title,
      description: event.summary,
      type: "article",
    },
  };
}

export default async function EventDetailPage(
  props: PageProps<"/evenements/[slug]">,
) {
  const { slug } = await props.params;
  const event = getEventBySlug(slug);
  if (!event) notFound();

  const isPast = event.status === "past";
  const others = (isPast ? pastEvents() : upcomingEvents())
    .filter((e) => e.slug !== slug)
    .slice(0, 2);

  return (
    <SiteShell>
      <PageHero
        eyebrow={`${event.category} · ${event.date}`}
        title={event.title}
        intro={event.summary}
        photo={photos[event.cover]}
        photoAlt={event.title}
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "Événements", href: "/evenements" },
          { label: event.title },
        ]}
        height="tall"
      />

      {/* Métadonnées + statut */}
      <section className="bg-linen border-b border-ink/10">
        <Container>
          <div className="py-6 flex flex-wrap items-center justify-between gap-4 text-[12px] uppercase tracking-[0.16em] text-ink-soft/70">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span
                className={`px-2.5 py-1 ${
                  isPast
                    ? "bg-ink-soft/10 text-ink-soft"
                    : "bg-ocre text-linen"
                }`}
              >
                {isPast ? "Événement passé" : "À venir"}
              </span>
              <span>{event.location}</span>
            </div>
            <Link href="/evenements" className="link-underline text-ink">
              ← Tous les événements
            </Link>
          </div>
        </Container>
      </section>

      {/* Description + CTA */}
      <section className="bg-linen py-20 md:py-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="eyebrow">À propos</p>
              <h2 className="font-display mt-5 text-[clamp(1.8rem,3.5vw,2.8rem)] leading-[1.1] text-ink">
                {isPast ? "Ce qu'on en a fait." : "Ce qu'on va faire."}
              </h2>
              <div className="mt-7 space-y-5 text-[16.5px] leading-[1.75] text-ink-soft max-w-2xl">
                {event.description.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              {event.cta && !isPast && (
                <div className="mt-10">
                  <Button href={event.cta.href} variant="primary" arrow>
                    {event.cta.label}
                  </Button>
                </div>
              )}
            </div>

            <aside className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-ink/10">
              <p className="eyebrow">Informations</p>
              <dl className="mt-6 space-y-5">
                <div className="border-b border-ink/10 pb-4">
                  <dt className="text-[11.5px] uppercase tracking-[0.18em] text-ink-soft/65">
                    Catégorie
                  </dt>
                  <dd className="font-display text-[20px] text-ink mt-1">
                    {event.category}
                  </dd>
                </div>
                <div className="border-b border-ink/10 pb-4">
                  <dt className="text-[11.5px] uppercase tracking-[0.18em] text-ink-soft/65">
                    Date
                  </dt>
                  <dd className="font-display text-[20px] text-ink mt-1">
                    {event.date}
                  </dd>
                </div>
                <div className="border-b border-ink/10 pb-4">
                  <dt className="text-[11.5px] uppercase tracking-[0.18em] text-ink-soft/65">
                    Lieu
                  </dt>
                  <dd className="font-display text-[20px] text-ink mt-1">
                    {event.location}
                  </dd>
                </div>
              </dl>

              {/* Outcomes pour les événements passés */}
              {isPast && event.outcomes && (
                <div className="mt-10">
                  <p className="eyebrow mb-5">Bilan</p>
                  <ul className="space-y-4">
                    {event.outcomes.map((o) => (
                      <li
                        key={o.label}
                        className="border-b border-ink/10 pb-4 last:border-b-0"
                      >
                        <p className="font-display text-[clamp(1.8rem,3.5vw,2.4rem)] leading-none text-ocre">
                          {o.value}
                        </p>
                        <p className="mt-2 text-[12.5px] uppercase tracking-[0.16em] text-ink-soft">
                          {o.label}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        </Container>
      </section>

      {/* Vidéo si présente */}
      {event.video && (
        <section className="bg-ink-night text-linen py-20 md:py-24">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <header className="lg:col-span-5">
                <p className="eyebrow text-copper">En vidéo</p>
                <h2 className="font-display mt-5 text-[clamp(1.8rem,3.5vw,2.6rem)] leading-tight text-linen">
                  {VIDEO_META[event.video.key].caption}.
                </h2>
                {event.video.caption && (
                  <p className="mt-5 text-[15.5px] leading-[1.7] text-linen/70 max-w-md">
                    {event.video.caption}
                  </p>
                )}
              </header>
              {(() => {
                const meta = VIDEO_META[event.video!.key];
                const isPortrait = meta.orientation === "portrait";
                return (
                  <div
                    className={
                      isPortrait
                        ? "lg:col-span-5 lg:col-start-8 mx-auto w-full max-w-[420px]"
                        : "lg:col-span-7"
                    }
                  >
                    <VideoPlayer
                      src={videos[event.video!.key]}
                      poster={photos[event.video!.poster]}
                      ratio={isPortrait ? "9 / 16" : "16 / 9"}
                    />
                  </div>
                );
              })()}
            </div>
          </Container>
        </section>
      )}

      {/* Galerie */}
      {event.gallery && event.gallery.length > 0 && (
        <section className="bg-cream py-20 md:py-24">
          <Container>
            <p className="eyebrow mb-10">Sur place</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              {event.gallery.map((key, i) => (
                <figure
                  key={key + i}
                  className={`relative overflow-hidden bg-ink/5 ${
                    i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"
                  }`}
                >
                  <Image
                    src={photos[key]}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover hover:scale-[1.04] transition-transform duration-700"
                  />
                </figure>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Autres événements */}
      {others.length > 0 && (
        <section className="bg-linen py-20 md:py-28 border-t border-ink/5">
          <Container>
            <div className="flex items-end justify-between mb-10">
              <h3 className="font-display text-[clamp(1.8rem,3.5vw,2.6rem)] leading-tight text-ink">
                {isPast ? "Autres archives" : "Autres rendez-vous"}.
              </h3>
              <Link
                href="/evenements"
                className="hidden md:inline-flex items-center gap-2 text-[13px] font-medium text-ink link-underline group"
              >
                <span>Tous les événements</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {others.map((e) => (
                <Link
                  key={e.slug}
                  href={`/evenements/${e.slug}`}
                  className="group block"
                >
                  <figure className="relative aspect-[16/10] overflow-hidden bg-ink/5">
                    <Image
                      src={photos[e.cover]}
                      alt={e.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </figure>
                  <div className="mt-5">
                    <p className="eyebrow">{e.date}</p>
                    <h4 className="font-display mt-2 text-[22px] leading-tight text-ink group-hover:text-ocre-deep transition-colors">
                      {e.title}
                    </h4>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}
    </SiteShell>
  );
}
