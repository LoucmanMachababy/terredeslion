import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { photos } from "@/lib/media";

export type LegalSection = {
  title: string;
  paragraphs?: string[];
  list?: { label: string; value: string }[];
};

type Props = {
  eyebrow: string;
  pageTitle: React.ReactNode;
  intro?: string;
  crumbLabel: string;
  sections: LegalSection[];
  updated?: string;
};

export function LegalPage({
  eyebrow,
  pageTitle,
  intro,
  crumbLabel,
  sections,
  updated,
}: Props) {
  return (
    <SiteShell>
      <PageHero
        eyebrow={eyebrow}
        title={pageTitle}
        intro={intro}
        photo={photos.standBoxe}
        photoAlt=""
        crumbs={[{ label: "Accueil", href: "/" }, { label: crumbLabel }]}
      />

      <section className="bg-linen py-20 md:py-28">
        <Container size="narrow">
          {updated && (
            <p className="text-[12px] uppercase tracking-[0.18em] text-ink-soft/65 mb-12">
              Dernière mise à jour : {updated}
            </p>
          )}

          <div className="space-y-14">
            {sections.map((s) => (
              <article key={s.title}>
                <h2 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] leading-tight text-ink">
                  {s.title}
                </h2>
                {s.paragraphs?.map((p, i) => (
                  <p
                    key={i}
                    className="mt-5 text-[16px] leading-[1.75] text-ink-soft"
                  >
                    {p}
                  </p>
                ))}
                {s.list && (
                  <dl className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-y-4 gap-x-8 border-t border-ink/10 pt-6">
                    {s.list.map((it) => (
                      <div key={it.label} className="border-b border-ink/5 pb-3 sm:border-0 sm:pb-0">
                        <dt className="text-[11.5px] uppercase tracking-[0.18em] text-ink-soft/65">
                          {it.label}
                        </dt>
                        <dd className="mt-1 text-[15px] text-ink">{it.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </article>
            ))}
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
