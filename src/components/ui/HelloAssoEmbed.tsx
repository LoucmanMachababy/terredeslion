"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  /** URL HelloAsso du formulaire — ex: https://www.helloasso.com/associations/x/formulaires/3 */
  url: string;
  /** Hauteur initiale du widget (px) — sera ajustée si HelloAsso envoie postMessage */
  initialHeight?: number;
  className?: string;
  title?: string;
};

/**
 * Iframe HelloAsso — utilise l'URL `/widget` qui est conçue pour être embarquée.
 * HelloAsso envoie périodiquement la hauteur réelle du contenu via postMessage,
 * ce qui permet d'éviter le double scroll.
 */
export function HelloAssoEmbed({
  url,
  initialHeight = 800,
  className = "",
  title = "Formulaire de don HelloAsso",
}: Props) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  // Sur mobile l'iframe HelloAsso est plus haute (formulaire en colonne unique).
  // On démarre avec une valeur adaptée pour éviter le saut visuel au load.
  const [height, setHeight] = useState(initialHeight);

  // L'URL widget standard
  const widgetUrl = url.endsWith("/widget") ? url : `${url}/widget`;

  // Ajuster la hauteur initiale selon la viewport mobile/desktop
  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 640px)").matches;
    if (isMobile && height === initialHeight) {
      setHeight(Math.max(initialHeight, 1200));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      // HelloAsso poste depuis son domaine — on filtre
      if (typeof e.origin !== "string" || !e.origin.includes("helloasso.com")) {
        return;
      }
      const data = e.data;
      // Plusieurs formats possibles, on tolère
      if (typeof data === "object" && data !== null) {
        const h =
          (data as Record<string, unknown>).height ??
          (data as Record<string, unknown>).iframeHeight;
        if (typeof h === "number" && h > 200) {
          setHeight(h);
        }
      }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <div className={`w-full bg-linen ${className}`}>
      <iframe
        ref={iframeRef}
        src={widgetUrl}
        title={title}
        loading="lazy"
        allow="payment"
        allowTransparency
        style={{ height }}
        className="w-full border-0 block"
      />
      <noscript>
        <p className="p-4 text-sm text-ink-soft">
          Activez JavaScript pour afficher le formulaire de don, ou{" "}
          <a href={url} target="_blank" rel="noreferrer" className="text-ocre underline">
            ouvrez le formulaire dans un nouvel onglet
          </a>
          .
        </p>
      </noscript>
    </div>
  );
}
