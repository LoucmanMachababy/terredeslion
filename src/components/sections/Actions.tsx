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
      className={`group relative overflow-hidden bg-ink ${item.span} col-span-2`}
    >
      <Image
        src={photos[item.photo]}
        alt=""
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-night/85 via-ink-night/15 to-transparent transition-opacity duration-300 group-hover:from-ink-night/90" />

      {/* Tag région */}
      <span
        className={`absolute top-4 left-4 text-[10.5px] uppercase tracking-[0.22em] px-2.5 py-1 backdrop-blur-sm ${
          item.region === "Afrique"
            ? "bg-ocre/85 text-linen"
            : "bg-savane/85 text-linen"
        }`}
      >
        {item.region}
      </span>

      {/* Titre & description */}
      <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 flex flex-col gap-1.5">
        <h3 className="font-display text-[22px] md:text-[26px] leading-tight text-linen translate-y-1.5 transition-transform duration-300 ease-out group-hover:translate-y-0">
          {item.title}
        </h3>
        <p className="text-[12.5px] md:text-[13px] leading-relaxed text-linen/75 max-w-md max-h-0 overflow-hidden opacity-0 transition-all duration-300 ease-out group-hover:max-h-20 group-hover:opacity-100">
          {item.desc}
        </p>
        <span className="absolute top-5 right-5 md:top-6 md:right-6 text-linen/80 opacity-0 -translate-x-2 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-x-0">
          <ArrowRight className="w-5 h-5" />
        </span>
      </div>
    </Link>
  );
}
