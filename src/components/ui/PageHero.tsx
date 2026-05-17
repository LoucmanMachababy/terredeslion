import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import type { StaticImageData } from "next/image";

type Crumb = { label: string; href?: string };

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  photo: string | StaticImageData;
  photoAlt: string;
  crumbs?: Crumb[];
  align?: "left" | "center";
  height?: "compact" | "tall";
};

export function PageHero({
  eyebrow,
  title,
  intro,
  photo,
  photoAlt,
  crumbs,
  align = "left",
  height = "compact",
}: Props) {
  const heightClass = height === "tall" ? "min-h-[78svh]" : "min-h-[58svh]";
  const alignClass = align === "center" ? "items-center text-center" : "items-end";

  return (
    <section className={`relative ${heightClass} w-full overflow-hidden bg-ink-night text-linen`}>
      <div className="absolute inset-0">
        <Image
          src={photo}
          alt={photoAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover ken-burns"
        />
        <div className="absolute inset-0 bg-ink-night/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-night/45 via-transparent to-ink-night/85" />
      </div>

      <Container as="div" className={`relative ${heightClass} flex ${alignClass} pt-32 pb-16`}>
        <div className={`max-w-3xl ${align === "center" ? "mx-auto" : ""}`}>
          {crumbs && (
            <nav aria-label="Fil d'Ariane" className="mb-6 flex flex-wrap items-center gap-2 text-[12px] uppercase tracking-[0.18em] text-linen/55">
              {crumbs.map((c, i) => (
                <span key={i} className="flex items-center gap-2">
                  {c.href ? (
                    <Link href={c.href} className="hover:text-linen link-underline">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-linen/85">{c.label}</span>
                  )}
                  {i < crumbs.length - 1 && <span className="opacity-50">·</span>}
                </span>
              ))}
            </nav>
          )}
          <p className="eyebrow text-ocre">{eyebrow}</p>
          <h1 className="font-display mt-5 text-[clamp(2.6rem,6vw,5rem)] leading-[1] font-light">
            {title}
          </h1>
          {intro && (
            <p className="mt-7 max-w-2xl text-base md:text-lg leading-relaxed text-linen/85">
              {intro}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
