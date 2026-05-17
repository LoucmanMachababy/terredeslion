import Image from "next/image";
import Link from "next/link";
import { photos, type PhotoKey } from "@/lib/media";
import { ArrowRight } from "@/components/ui/Icons";

type Card = {
  title: string;
  desc: string;
  href: string;
  photo: PhotoKey;
  accent: "ocre" | "savane" | "ink" | "copper";
};

const CARDS: Card[] = [
  {
    title: "Faire un don",
    desc: "Chaque euro a une trace. Suivez la vôtre.",
    href: "/faire-un-don",
    photo: "childrenGroup",
    accent: "ocre",
  },
  {
    title: "Devenir bénévole",
    desc: "Rejoindre les maraudes ou une mission terrain.",
    href: "/benevolat",
    photo: "maraudeFountain",
    accent: "savane",
  },
  {
    title: "Devenir partenaire",
    desc: "Entreprises, fondations, institutions — engageons-nous ensemble.",
    href: "/partenariats",
    photo: "standGourmand",
    accent: "ink",
  },
  {
    title: "Parrainer un orphelin",
    desc: "Soutenir durablement l'éducation et le quotidien d'un enfant.",
    href: "/parrainage",
    photo: "childGirlHijab",
    accent: "copper",
  },
];

const accentClasses: Record<Card["accent"], string> = {
  ocre: "bg-ocre",
  savane: "bg-savane",
  ink: "bg-ink-night",
  copper: "bg-copper",
};

export function Engage() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <header className="max-w-3xl mb-12 md:mb-16">
          <p className="eyebrow">Rejoignez-nous</p>
          <h2 className="font-display mt-5 text-[clamp(2.4rem,5vw,3.8rem)] leading-[1.05] text-ink">
            Quatre façons
            <br />
            d'<em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>agir</em>.
          </h2>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {CARDS.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group relative aspect-[3/4] overflow-hidden block bg-ink"
            >
              <Image
                src={photos[card.photo]}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-night/90 via-ink-night/30 to-ink-night/10" />

              {/* Bande d'accent en haut */}
              <span
                aria-hidden
                className={`absolute top-0 left-0 right-0 h-1 ${accentClasses[card.accent]}`}
              />

              <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col gap-2 text-linen">
                <h3 className="font-display text-[26px] leading-tight">{card.title}</h3>
                <p className="text-[13px] leading-relaxed text-linen/80 max-w-[26ch]">
                  {card.desc}
                </p>
                <span className="mt-3 inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.18em] text-linen">
                  <span>Découvrir</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
