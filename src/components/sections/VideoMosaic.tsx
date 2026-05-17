import { Container } from "@/components/ui/Container";
import { AutoplayLoop } from "@/components/ui/AutoplayLoop";
import { photos, videos, VIDEO_META } from "@/lib/media";

/**
 * Mosaïque "Capsules de terrain" — choix curaté de courtes boucles
 * représentatives des différents pans de l'association :
 * maraudes, mission terrain, orphelinat, événements.
 */
const TILES = [
  {
    video: "maraudesLyon" as const,
    poster: photos.maraudeFountain,
    span: "md:col-span-2 md:row-span-2",
  },
  {
    video: "arriveeVillage" as const,
    poster: photos.villageGroup,
    span: "md:col-span-2",
  },
  {
    video: "orphelinatRires" as const,
    poster: photos.childrenGreenGesture,
    span: "md:col-span-1",
  },
  {
    video: "maraudesLogistique" as const,
    poster: photos.maraudePrep,
    span: "md:col-span-1",
  },
  {
    video: "venteSolidaire" as const,
    poster: photos.standGourmand,
    span: "md:col-span-2",
  },
  {
    video: "coulissesPhoto" as const,
    poster: photos.foundersTuxedo,
    span: "md:col-span-2",
  },
];

export function VideoMosaic() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <Container size="wide">
        <header className="max-w-3xl mb-12 md:mb-16">
          <p className="eyebrow">Capsules de terrain</p>
          <h2 className="font-display mt-5 text-[clamp(2.4rem,5vw,3.8rem)] leading-[1.05] text-ink">
            Quelques{" "}
            <em
              className="not-italic text-ocre"
              style={{ fontStyle: "italic" }}
            >
              instants
            </em>
            ,
            <br />
            sans filtre.
          </h2>
          <p className="mt-6 max-w-xl text-[17px] leading-[1.7] text-ink-soft">
            Six secondes ici, vingt-cinq là-bas. Des fragments captés sur place :
            maraudes lyonnaises, missions africaines, levées de fonds. Pas de
            mise en scène — juste le quotidien.
          </p>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3 md:gap-4">
          {TILES.map((t) => {
            const meta = VIDEO_META[t.video];
            return (
              <figure
                key={t.video}
                className={`group relative overflow-hidden bg-ink ${t.span}`}
              >
                <AutoplayLoop
                  src={videos[t.video]}
                  poster={t.poster}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-night/65 via-transparent to-transparent opacity-90" />
                <figcaption className="absolute bottom-3 left-4 right-4 flex items-baseline gap-3 text-linen">
                  <span className="text-[11px] uppercase tracking-[0.18em]">
                    {meta.caption}
                  </span>
                  <span className="text-[10.5px] text-linen/60">
                    {meta.duration}s
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
