import Image from "next/image";
import { photos, type PhotoKey } from "@/lib/media";

type Tile = {
  key: PhotoKey;
  alt: string;
  caption: string;
  span: string; // grid placement
};

// Mosaïque éditoriale — alternance portraits / paysages, full-bleed.
// Spans préfixés avec md: pour ne s'appliquer qu'à partir de la grille 4 colonnes.
const TILES: Tile[] = [
  { key: "childGirlHijab", alt: "Portrait d'une fillette au hijab fleuri", caption: "Sénégal — 2024", span: "md:row-span-2" },
  { key: "maraudePrep", alt: "Préparation des barquettes pour la maraude", caption: "Vénissieux — Maraude", span: "" },
  { key: "childrenGreenGesture", alt: "Enfants en uniformes verts", caption: "Diawara — École", span: "" },
  { key: "maraudeFountain", alt: "Bénévoles autour d'une fontaine à Lyon", caption: "Lyon — Place publique", span: "md:row-span-2" },
  { key: "childBoyGreen", alt: "Portrait d'un garçon en uniforme vert", caption: "Sénégal — Orphelinat", span: "" },
  { key: "villageGroup", alt: "Groupe de bénévoles dans un village", caption: "Mali — Mission terrain", span: "md:col-span-2" },
  { key: "maraudeBags", alt: "Sacs en papier pour la distribution", caption: "Vénissieux — Préparation", span: "" },
  { key: "orphanageGroup", alt: "Équipe à l'entrée de l'orphelinat", caption: "Sénégal — Orphelinat", span: "md:col-span-2" },
  { key: "childrenGroup", alt: "Groupe d'enfants en uniformes verts", caption: "Diawara — Salle de classe", span: "" },
];

export function Gallery() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-[1500px] px-6 lg:px-10">
        <header className="max-w-3xl mb-12 md:mb-16">
          <p className="eyebrow">Visages du terrain</p>
          <h2 className="font-display mt-5 text-[clamp(2.4rem,5vw,3.8rem)] leading-[1.05] text-ink">
            Là où nous passons,
            <br />
            quelque chose{" "}
            <em className="not-italic text-ocre" style={{ fontStyle: "italic" }}>
              reste
            </em>
            .
          </h2>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[160px] sm:auto-rows-[200px] md:auto-rows-[220px] gap-2 sm:gap-3 md:gap-4">
          {TILES.map((tile) => (
            <figure
              key={tile.key}
              className={`group relative overflow-hidden bg-ink/5 ${tile.span}`}
            >
              <Image
                src={photos[tile.key]}
                alt={tile.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
              {/* Dégradé visible mobile, plus marqué pour lisibilité de la légende */}
              <div className="absolute inset-0 bg-gradient-to-t from-ink-night/70 via-ink-night/15 to-transparent md:from-ink-night/40 md:via-transparent md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300" />
              <figcaption className="absolute bottom-2 left-3 right-3 sm:bottom-3 sm:left-4 sm:right-4 text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-linen md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:transition-all md:duration-300">
                {tile.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
