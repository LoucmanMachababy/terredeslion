import Image from "next/image";
import Link from "next/link";
import { photos, type PhotoKey } from "@/lib/media";
import { ArrowRight } from "@/components/ui/Icons";

type ActionItem = {
  region: "France" | "Afrique";
  title: string;
  desc: string;
  href: string;
  photo: PhotoKey;
  span: string; // tailwind classes for grid placement
};

const ITEMS: ActionItem[] = [
  {
    region: "Afrique",
    title: "Eau & puits",
    desc: "20+ puits creusés pour un accès durable à l'eau potable.",
    href: "/nos-actions/afrique/eau",
    photo: "childBoyGreen",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    region: "France",
    title: "Maraudes",
    desc: "Chaque semaine, repas chauds et présence dans les rues de Lyon.",
    href: "/nos-actions/france/maraudes",
    photo: "maraudePrep",
    span: "md:col-span-2",
  },
  {
    region: "Afrique",
    title: "Éducation",
    desc: "École de Diawara : rénovation, fournitures, scolarisation.",
    href: "/nos-actions/afrique/education",
    photo: "childrenGroup",
    span: "md:col-span-2",
  },
  {
    region: "Afrique",
    title: "Santé",
    desc: "Échographe livré à l'hôpital de Kounghany — Sénégal.",
    href: "/nos-actions/afrique/sante",
    photo: "imamSenegal",
    span: "md:col-span-2",
  },
  {
    region: "France",
    title: "Colis alimentaires",
    desc: "Distribution mensuelle aux familles en précarité.",
    href: "/nos-actions/france/colis",
    photo: "maraudeBags",
    span: "md:col-span-2",
  },
  {
    region: "Afrique",
    title: "Parrainage d'orphelins",
    desc: "15 enfants soutenus chaque mois — éducation, santé, foyer.",
    href: "/nos-actions/afrique/orphelins",
    photo: "orphanageGroup",
    span: "md:col-span-3",
  },
  {
    region: "France",
    title: "Ramadan solidaire",
    desc: "Repas chauds et colis pour les jeûneurs en difficulté.",
    href: "/nos-actions/france/ramadan",
    photo: "trioField",
    span: "md:col-span-3",
  },
];

export function Actions() {
  return (
    <section className="bg-linen py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <header className="max-w-3xl mb-12 md:mb-16">
          <p className="eyebrow">Nos actions</p>
          <h2 className="font-display mt-5 text-[clamp(2.4rem,5vw,3.8rem)] leading-[1.05] text-ink">
            Le geste,
            <br />
            puis la{" "}
            <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>
              trace
            </em>
            .
          </h2>
          <p className="mt-6 max-w-xl text-[17px] leading-[1.7] text-ink-soft">
            Sept axes d'engagement, deux territoires, une seule règle&nbsp;: laisser
            quelque chose qui tient après nous.
          </p>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-6 auto-rows-[200px] md:auto-rows-[230px] gap-3 md:gap-4">
          {ITEMS.map((item) => (
            <ActionCell key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ActionCell({ item }: { item: ActionItem }) {
  return (
    <Link
      href={item.href}
      className={`group relative overflow-hidden bg-ink col-span-2 ${item.span}`}
    >
      <Image
        src={photos[item.photo]}
        alt=""
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-night/90 via-ink-night/30 to-ink-night/5 transition-opacity duration-300 group-hover:from-ink-night/95" />

      {/* Tag région */}
      <span
        className={`absolute top-3 left-3 md:top-4 md:left-4 text-[10px] md:text-[10.5px] uppercase tracking-[0.18em] md:tracking-[0.22em] px-2 md:px-2.5 py-1 backdrop-blur-sm ${
          item.region === "Afrique"
            ? "bg-ocre/85 text-linen"
            : "bg-savane/85 text-linen"
        }`}
      >
        {item.region}
      </span>

      {/* Titre + description : visible par défaut sur mobile, animée au hover en desktop */}
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 md:p-6 text-linen">
        <h3 className="font-display text-[20px] sm:text-[22px] md:text-[26px] leading-tight md:translate-y-1.5 md:transition-transform md:duration-300 md:ease-out md:group-hover:translate-y-0">
          {item.title}
        </h3>
        <p className="mt-1.5 text-[12px] sm:text-[12.5px] md:text-[13px] leading-relaxed text-linen/85 md:text-linen/75 md:max-h-0 md:overflow-hidden md:opacity-0 md:transition-all md:duration-300 md:ease-out md:group-hover:max-h-20 md:group-hover:opacity-100">
          {item.desc}
        </p>
      </div>

      {/* Flèche : visible mobile, animée au hover desktop */}
      <span className="absolute top-3 right-3 sm:top-4 sm:right-4 md:top-6 md:right-6 text-linen/85 md:opacity-0 md:-translate-x-2 md:transition-all md:duration-300 md:ease-out md:group-hover:opacity-100 md:group-hover:translate-x-0">
        <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
      </span>
    </Link>
  );
}
