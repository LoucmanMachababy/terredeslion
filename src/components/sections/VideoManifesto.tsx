import { Container } from "@/components/ui/Container";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { photos, videos, VIDEO_META } from "@/lib/media";

/**
 * Vidéo manifeste — choix éditorial : "Soir de maraude" (35s, vertical).
 * C'est le rush narratif le plus long et le plus identitaire :
 * il documente le geste fondateur de l'association.
 */
const VIDEO = "maraudesVlog" as const;

export function VideoManifesto() {
  const meta = VIDEO_META[VIDEO];
  const isPortrait = meta.orientation === "portrait";

  return (
    <section className="bg-ink-night text-linen py-24 md:py-32">
      <Container>
        <div
          className={`grid grid-cols-1 gap-10 lg:gap-16 items-end ${
            isPortrait ? "lg:grid-cols-12" : "lg:grid-cols-12"
          }`}
        >
          <header className={isPortrait ? "lg:col-span-7" : "lg:col-span-5"}>
            <p className="eyebrow text-copper">Carnet vidéo</p>
            <h2 className="font-display mt-5 text-[clamp(2.4rem,5vw,3.8rem)] leading-[1.05] text-linen">
              Un soir de{" "}
              <em
                className="not-italic text-ocre"
                style={{ fontStyle: "italic" }}
              >
                maraude
              </em>
              .
            </h2>
            <p className="mt-6 max-w-md text-[16px] leading-[1.7] text-linen/70">
              35 secondes pour comprendre. Préparation des sacs, départ en
              équipe, tournée de nuit. C'est par ce geste que tout a commencé en
              avril 2020 — et c'est ce qui se rejoue chaque samedi soir, depuis
              cinq ans.
            </p>
          </header>

          <div
            className={
              isPortrait
                ? "lg:col-span-5 mx-auto w-full max-w-[420px]"
                : "lg:col-span-7"
            }
          >
            <VideoPlayer
              src={videos[VIDEO]}
              poster={photos.maraudePrep}
              posterAlt="Préparation des sacs avant la maraude"
              caption="Vénissieux — Soir de maraude"
              ratio={isPortrait ? "9 / 16" : "16 / 9"}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
