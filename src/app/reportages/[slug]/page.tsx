import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { ArrowRight } from "@/components/ui/Icons";
import { REPORTAGES, getReportageBySlug } from "@/lib/reportages";
import { photos, videos, VIDEO_META } from "@/lib/media";

export function generateStaticParams() {
  return REPORTAGES.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata(
  props: PageProps<"/reportages/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const r = getReportageBySlug(slug);
  if (!r) return { title: "Reportage introuvable" };
  return {
    title: `${r.title} — La Terre des Lions`,
    description: r.chapeau,
    openGraph: {
      title: r.title,
      description: r.chapeau,
      type: "article",
      publishedTime: r.publishedAt,
    },
  };
}

export default async function ReportageArticle(
  props: PageProps<"/reportages/[slug]">,
) {
  const { slug } = await props.params;
  const reportage = getReportageBySlug(slug);
  if (!reportage) notFound();

  const others = REPORTAGES.filter((r) => r.slug !== slug).slice(0, 2);

  return (
    <SiteShell>
      <PageHero
        eyebrow={`Reportage — ${reportage.category} · ${reportage.date}`}
        title={reportage.title}
        intro={reportage.chapeau}
        photo={photos[reportage.cover]}
        photoAlt={reportage.title}
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "Reportages", href: "/reportages" },
          { label: reportage.title },
        ]}
        height="tall"
      />

      {/* Méta-info article */}
      <section className="bg-linen border-b border-ink/10">
        <Container>
          <div className="py-6 flex flex-wrap items-center justify-between gap-4 text-[12px] uppercase tracking-[0.16em] text-ink-soft/70">
            <div className="flex items-center gap-5">
              <span>{reportage.author}</span>
              <span className="opacity-40">·</span>
              <span>{reportage.readingMinutes} min de lecture</span>
            </div>
            <Link href="/reportages" className="link-underline text-ink">
              ← Tous les reportages
            </Link>
          </div>
        </Container>
      </section>

      {/* Corps de l'article */}
      <article className="bg-linen pt-16 pb-24 md:pt-20 md:pb-32">
        <Container size="narrow">
          <div className="space-y-8 text-[17px] leading-[1.8] text-ink-soft">
            {reportage.body.map((block, i) => {
              if (block.type === "paragraph") {
                return (
                  <p
                    key={i}
                    className="first-of-type:text-[19px] first-of-type:leading-[1.7] first-of-type:text-ink"
                  >
                    {block.text}
                  </p>
                );
              }
              if (block.type === "subheading") {
                return (
                  <h2
                    key={i}
                    className="font-display text-[clamp(1.8rem,3vw,2.4rem)] leading-tight text-ink mt-12"
                  >
                    {block.text}
                  </h2>
                );
              }
              if (block.type === "image") {
                return (
                  <figure key={i} className="my-12 -mx-4 md:-mx-12">
                    <div className="relative aspect-[16/10] overflow-hidden bg-ink/5">
                      <Image
                        src={photos[block.photo]}
                        alt={block.caption ?? ""}
                        fill
                        sizes="(max-width: 1024px) 100vw, 920px"
                        className="object-cover"
                      />
                    </div>
                    {block.caption && (
                      <figcaption className="mt-3 text-[12.5px] italic text-ink-soft/70 px-4 md:px-12">
                        {block.caption}
                      </figcaption>
                    )}
                  </figure>
                );
              }
              if (block.type === "video") {
                const meta = VIDEO_META[block.video];
                const isPortrait = meta.orientation === "portrait";
                return (
                  <figure key={i} className="my-12 -mx-4 md:-mx-12">
                    <div
                      className={
                        isPortrait
                          ? "mx-auto w-full max-w-[440px]"
                          : ""
                      }
                    >
                      <VideoPlayer
                        src={videos[block.video]}
                        poster={photos[block.poster]}
                        ratio={isPortrait ? "9 / 16" : "16 / 9"}
                      />
                    </div>
                    {block.caption && (
                      <figcaption className="mt-3 text-[12.5px] italic text-ink-soft/70 px-4 md:px-12 text-center">
                        {block.caption}
                      </figcaption>
                    )}
                  </figure>
                );
              }
              if (block.type === "quote") {
                return (
                  <blockquote
                    key={i}
                    className="my-12 border-l-2 border-ocre pl-6 md:pl-8"
                  >
                    <p className="font-display text-[24px] md:text-[28px] leading-[1.3] text-ink">
                      <span className="text-ocre">«</span> {block.text}{" "}
                      <span className="text-ocre">»</span>
                    </p>
                    {block.attribution && (
                      <footer className="mt-4 text-[12px] uppercase tracking-[0.18em] text-ink-soft/65">
                        — {block.attribution}
                      </footer>
                    )}
                  </blockquote>
                );
              }
              return null;
            })}
          </div>
        </Container>
      </article>

      {/* Articles liés */}
      <section className="bg-sand py-20 md:py-28">
        <Container>
          <p className="eyebrow mb-10">À lire aussi</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {others.map((r) => (
              <Link
                key={r.slug}
                href={`/reportages/${r.slug}`}
                className="group block"
              >
                <figure className="relative aspect-[16/10] overflow-hidden bg-ink/5">
                  <Image
                    src={photos[r.cover]}
                    alt={r.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </figure>
                <div className="mt-6">
                  <p className="eyebrow">
                    {r.category} · {r.date}
                  </p>
                  <h3 className="font-display mt-3 text-[24px] leading-tight text-ink group-hover:text-ocre-deep transition-colors">
                    {r.title}
                  </h3>
                  <span className="mt-4 inline-flex items-center gap-2 text-[13px] font-medium text-ink link-underline">
                    <span>Lire</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
