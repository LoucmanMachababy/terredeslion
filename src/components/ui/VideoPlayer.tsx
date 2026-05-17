"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { PlayIcon } from "@/components/ui/Icons";

type Props = {
  src: string;
  poster: string;
  posterAlt?: string;
  caption?: string;
  className?: string;
  /** Aspect ratio en CSS, ex: "16/9" ou "21/9". Défaut 16/9. */
  ratio?: string;
};

/**
 * Lecteur vidéo "manifeste" — poster image + bouton play centré.
 * Au clic, le player passe en lecture avec contrôles natifs.
 */
export function VideoPlayer({
  src,
  poster,
  posterAlt = "",
  caption,
  className = "",
  ratio = "16 / 9",
}: Props) {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  function start() {
    setPlaying(true);
    // Lancement immédiat dès que React monte la vidéo
    requestAnimationFrame(() => {
      videoRef.current?.play().catch(() => {});
    });
  }

  return (
    <figure className={`group relative w-full overflow-hidden bg-ink-night ${className}`} style={{ aspectRatio: ratio }}>
      {!playing && (
        <button
          type="button"
          onClick={start}
          aria-label="Lire la vidéo"
          className="absolute inset-0 z-10 flex items-center justify-center cursor-pointer"
        >
          <Image
            src={poster}
            alt={posterAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 1200px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-ink-night/35 transition-opacity duration-300 group-hover:bg-ink-night/45" />

          <span className="relative flex items-center gap-3 text-linen">
            <span className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-ocre/95 transition-all duration-300 group-hover:scale-110 group-hover:bg-ocre">
              <PlayIcon className="w-6 h-6 md:w-7 md:h-7 translate-x-0.5" />
            </span>
            <span className="hidden md:inline-block text-[12px] uppercase tracking-[0.22em] backdrop-blur-sm bg-ink-night/30 px-3 py-1.5">
              Lire le film
            </span>
          </span>
        </button>
      )}

      {playing && (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          controls
          playsInline
          className="absolute inset-0 w-full h-full object-cover bg-ink-night"
        />
      )}

      {caption && (
        <figcaption className="absolute bottom-3 left-4 right-4 text-[11px] uppercase tracking-[0.18em] text-linen/85">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
