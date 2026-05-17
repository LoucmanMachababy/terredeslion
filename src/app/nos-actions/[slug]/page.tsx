import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { PullQuote } from "@/components/ui/PullQuote";
import { Button } from "@/components/ui/Button";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { ArrowRight } from "@/components/ui/Icons";
import { ACTIONS, getActionBySlug } from "@/lib/actions";
import { photos, videos, VIDEO_META } from "@/lib/media";
import { HELLOASSO } from "@/lib/links";

export function generateStaticParams() {
  return ACTIONS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata(props: PageProps<"/nos-actions/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const action = getActionBySlug(slug);
  if (!action) return { title: "Action introuvable" };
  return {
    title: `${action.title} — La Terre des Lions`,
    description: action.shortDesc,
  };
}

export default async function ActionDetailPage(props: PageProps<"/nos-actions/[slug]">) {
  const { slug } = await props.params;
  const action = getActionBySlug(slug);
  if (!action) notFound();

  const others = ACTIONS.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <SiteShell>
      <PageHero
        eyebrow={`${action.region} — ${action.title}`}
        title={action.title}
        intro={action.angle}
        photo={photos[action.photo]}
        photoAlt={action.title}
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "Nos actions", href: "/nos-actions" },
          { label: action.title },
        ]}
        height="tall"
      />

      {/* Body éditorial + chiffres */}
      <section className="bg-linen py-24 md:py-32">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="eyebrow">Le contexte</p>
              <h2 className="font-display mt-5 text-[clamp(2rem,4vw,3rem)] leading-[1.1] text-ink">
                Ce qu'on fait,
                <br />
                <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>
                  comment
                </em> on le fait.
              </h2>
              <div className="mt-8 max-w-xl text-[16.5px] leading-[1.75] text-ink-soft space-y-5">
                <p>{action.longDesc}</p>
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <Button
                  href={
                    action.slug === "orphelins"
                      ? HELLOASSO.parrainageOrphelin
                      : HELLOASSO.projets
                  }
                  variant="primary"
                  arrow
                >
                  {action.slug === "orphelins"
                    ? "Parrainer un enfant"
                    : "Soutenir ce projet"}
                </Button>
              </div>
            </div>

            <aside className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-ink/10">
              <p className="eyebrow">Preuves chiffrées</p>
              <div className="mt-6 space-y-6">
                {action.proofs.map((p) => (
                  <div key={p.label} className="border-b border-ink/10 pb-5 last:border-b-0">
                    <p className="font-display text-[clamp(2.5rem,5vw,3.4rem)] leading-none text-ocre">
                      {p.value}
                    </p>
                    <p className="mt-2 text-[13px] uppercase tracking-[0.16em] text-ink-soft">
                      {p.label}
                    </p>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* Vidéo de l'action si présente */}
      {action.video && (
        <section className="bg-ink-night text-linen py-20 md:py-28">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <header className="lg:col-span-5">
                <p className="eyebrow text-copper">En vidéo</p>
                <h2 className="font-display mt-5 text-[clamp(2rem,4vw,3rem)] leading-[1.05] text-linen">
                  {VIDEO_META[action.video.key].caption}.
                </h2>
                <p className="mt-5 text-[15.5px] leading-[1.7] text-linen/70 max-w-md">
                  {action.video.caption}
                </p>
                <p className="mt-6 text-[11.5px] uppercase tracking-[0.18em] text-linen/45">
                  {VIDEO_META[action.video.key].duration}s — capté sur place
                </p>
              </header>

              {(() => {
                const meta = VIDEO_META[action.video.key];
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
                      src={videos[action.video.key]}
                      poster={photos[action.video.poster]}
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
      <section className="bg-cream py-20 md:py-28">
        <Container>
          <p className="eyebrow mb-10">Sur le terrain</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {action.gallery.map((key, i) => (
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

          <div className="mt-16 max-w-3xl">
            <PullQuote attribution={`Équipe ${action.region}`}>
              {action.angle}
            </PullQuote>
          </div>
        </Container>
      </section>

      {/* Autres actions */}
      <section className="bg-linen py-20 md:py-28 border-t border-ink/5">
        <Container>
          <div className="flex items-end justify-between mb-10">
            <h3 className="font-display text-[clamp(1.8rem,3.5vw,2.6rem)] leading-tight text-ink">
              D'autres engagements,
              <br />
              <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>
                même promesse
              </em>.
            </h3>
            <Link
              href="/nos-actions"
              className="hidden md:inline-flex items-center gap-2 text-[13px] font-medium text-ink link-underline group"
            >
              <span>Toutes les actions</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            {others.map((a) => (
              <Link
                key={a.slug}
                href={`/nos-actions/${a.slug}`}
                className="group block relative aspect-[4/5] overflow-hidden bg-ink"
              >
                <Image
                  src={photos[a.photo]}
                  alt={a.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-night/85 via-ink-night/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-linen">
                  <span className="text-[10.5px] uppercase tracking-[0.22em] text-linen/75">
                    {a.region}
                  </span>
                  <h4 className="mt-1 font-display text-[22px] leading-tight">
                    {a.title}
                  </h4>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
