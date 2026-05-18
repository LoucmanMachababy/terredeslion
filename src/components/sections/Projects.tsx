import Image from "next/image";
import Link from "next/link";
import { photos, type PhotoKey } from "@/lib/media";
import { ArrowRight } from "@/components/ui/Icons";

type Project = {
  title: string;
  region: string;
  desc: string;
  progress: number; // 0-100, -1 for "à venir"
  photo: PhotoKey;
  href: string;
};

const PROJECTS: Project[] = [
  {
    title: "École de Diawara — phase 2",
    region: "Sénégal",
    desc: "Rénovation complète des salles de classe et fournitures pour 240 élèves.",
    progress: 68,
    photo: "educationDiawara",
    href: "/nos-actions/education",
  },
  {
    title: "Puits de Tambacounda",
    region: "Sénégal",
    desc: "Forage et installation pour un village de 600 habitants sans accès à l'eau.",
    progress: 42,
    photo: "imamSenegal",
    href: "/nos-actions/eau",
  },
  {
    title: "Voyage humanitaire — automne 2026",
    region: "Sénégal",
    desc: "Deux semaines de mission terrain en octobre : supervision de chantier, distributions, suivi médical.",
    progress: -1,
    photo: "villageGroup",
    href: "/evenements/voyage-humanitaire-octobre-2026",
  },
];

export function Projects() {
  return (
    <section className="bg-linen py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <header className="max-w-3xl mb-12 md:mb-16">
          <p className="eyebrow">Projets en cours</p>
          <h2 className="font-display mt-5 text-[clamp(2.4rem,5vw,3.8rem)] leading-[1.05] text-ink">
            Ce qu'on{" "}
            <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>
              construit
            </em>
            ,
            <br />
            maintenant.
          </h2>
        </header>

        <div className="space-y-4 md:space-y-5">
          {PROJECTS.map((p) => (
            <article
              key={p.title}
              className="group relative bg-sand overflow-hidden grid grid-cols-1 md:grid-cols-12 gap-0"
            >
              <div className="md:col-span-4 relative aspect-[16/10] md:aspect-auto md:min-h-[260px] overflow-hidden">
                <Image
                  src={photos[p.photo]}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="md:col-span-8 p-6 md:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[10.5px] uppercase tracking-[0.22em] text-ocre">
                    {p.region}
                  </span>
                  <span className="w-6 h-px bg-ink/15" />
                  <span className="text-[10.5px] uppercase tracking-[0.22em] text-ink-soft/70">
                    {p.progress < 0 ? "Lancement bientôt" : `${p.progress}% financé`}
                  </span>
                </div>
                <h3 className="font-display text-[26px] md:text-[32px] leading-tight text-ink">
                  {p.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-ink-soft max-w-2xl">
                  {p.desc}
                </p>

                {/* Progress bar */}
                {p.progress >= 0 && (
                  <div className="mt-6 max-w-xl">
                    <div className="relative h-[3px] bg-ink/10 overflow-hidden">
                      <span
                        className="absolute inset-y-0 left-0 bg-ocre transition-all duration-700"
                        style={{ width: `${p.progress}%` }}
                      />
                    </div>
                  </div>
                )}

                <Link
                  href={p.href}
                  className="mt-6 inline-flex items-center gap-2 text-[13.5px] font-medium text-ink link-underline"
                >
                  <span>Soutenir ce projet</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
