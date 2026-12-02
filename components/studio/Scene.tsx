"use client";

import { useRef, useSyncExternalStore, type CSSProperties } from "react";
import Image from "next/image";
import { foreground, mug, objects, spaces, studioSettings, ui, type Zone } from "@/content/studio";

/**
 * Le studio : un seul diorama continu, en trois images de même hauteur qui se raccordent
 * (bureau, salon, kitchenette). Tant qu'une image manque, un bloc gris la remplace.
 *
 * - Ordinateur : les trois espaces se touchent et forment une bande à la largeur de la page.
 * - Téléphone : la bande prend la hauteur de l'écran disponible et défile à l'horizontale,
 *   avec un léger aimant sur chaque espace (voir .studio-strip dans globals.css).
 * Les proportions des images ne sont jamais déformées.
 */
export default function Scene({ onOpen }: { onOpen: (id: string) => void }) {
  const stripRef = useRef<HTMLDivElement>(null);
  const hintSeen = useSyncExternalStore(subscribeHint, getHintSeen, () => true);

  function handleScroll() {
    const strip = stripRef.current;
    if (!strip) return;
    if (strip.scrollLeft > 24 && !hintSeen) markHintSeen();
    // Parallaxe (pour plus tard) : on transmet la position du défilement aux objets de premier plan
    if (foreground.length > 0) strip.style.setProperty("--scroll-x", String(strip.scrollLeft));
  }

  return (
    <div className="relative h-full lg:h-auto">
      <div
        ref={stripRef}
        onScroll={handleScroll}
        aria-label={ui.studio}
        role="region"
        className={`studio-strip no-scrollbar flex h-full lg:h-auto lg:overflow-hidden lg:rounded-2xl ${
          studioSettings.showZones ? "zones-shown" : ""
        }`}
      >
        {spaces.map((space, index) => (
          <section
            key={space.id}
            aria-labelledby={`espace-${space.id}`}
            className="studio-space space-reveal relative overflow-hidden"
            style={{ "--w": space.image.width, "--h": space.image.height, "--i": index } as CSSProperties}
          >
            {space.image.src ? (
              <Image
                src={space.image.src}
                alt=""
                fill
                priority={index === 0}
                sizes="(min-width: 1024px) 33vw, 120vh"
                className="object-cover"
              />
            ) : (
              <>
                <div aria-hidden="true" className="studio-ph absolute inset-0" />
                {/* Cloison provisoire : sur les images, elle sera dessinée */}
                {index > 0 && <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-white/70" />}
                <p
                  aria-hidden="true"
                  className="absolute bottom-2 right-3 font-mono text-[9px] uppercase tracking-wide text-w-muted"
                >
                  Image : {space.id}.png
                </p>
              </>
            )}

            {/* Le nom de l'espace : une petite étiquette posée dans le décor */}
            <h2
              id={`espace-${space.id}`}
              style={{ left: `${space.label.left}%`, top: `${space.label.top}%` }}
              className="absolute rounded-md bg-white/85 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-w-ink"
            >
              {space.name}
              <span className="sr-only"> : {space.role}</span>
            </h2>

            <ul>
              {objects
                .filter((object) => object.space === space.id)
                .map((object) => (
                  <li key={object.id} className="absolute" style={zoneStyle(object.zone)}>
                    <button
                      type="button"
                      onClick={() => onOpen(object.id)}
                      aria-haspopup="dialog"
                      aria-label={object.name}
                      className="studio-zone"
                    >
                      <span className="zone-label">{object.short}</span>
                    </button>
                  </li>
                ))}

              {space.id === "bureau" && (
                // Le mug n'est pas cliquable : il situe d'un coup d'œil
                <li className="absolute" style={zoneStyle(mug.zone)}>
                  <p className="mug-zone">
                    <span className="font-semibold">{mug.name}</span> · {mug.label}
                  </p>
                </li>
              )}
            </ul>

            {/* Premier plan avec parallaxe (pour plus tard, vide pour l'instant) */}
            {foreground
              .filter((item) => item.space === space.id)
              .map((item) => (
                <div
                  key={item.src}
                  aria-hidden="true"
                  className="parallax pointer-events-none absolute"
                  style={{ ...zoneStyle(item.zone), "--depth": item.depth } as CSSProperties}
                >
                  <Image src={item.src} alt="" fill sizes="40vw" className="object-contain" />
                </div>
              ))}
          </section>
        ))}
      </div>

      {/* Au premier passage sur téléphone : un petit indice pour inviter à glisser */}
      {!hintSeen && (
        <p
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-w-ink/85 px-4 py-2 text-sm font-semibold text-white lg:hidden"
        >
          {ui.swipeHint}
          <span className="swipe-nudge">→</span>
        </p>
      )}
    </div>
  );
}

function zoneStyle(zone: Zone): CSSProperties {
  return { left: `${zone.left}%`, top: `${zone.top}%`, width: `${zone.width}%`, height: `${zone.height}%` };
}

/* L'indice « Glissez » n'apparaît qu'au premier passage : on s'en souvient dans le navigateur */
const HINT_KEY = "studio-indice-glisser-vu";
const HINT_EVENT = "studio-indice-glisser";
let hintSeenInMemory = false;

function getHintSeen() {
  if (hintSeenInMemory) return true;
  try {
    return window.localStorage.getItem(HINT_KEY) === "1";
  } catch {
    return false;
  }
}

function markHintSeen() {
  hintSeenInMemory = true;
  try {
    window.localStorage.setItem(HINT_KEY, "1");
  } catch {
    // Navigation privée : on s'en souvient seulement pendant la visite
  }
  window.dispatchEvent(new Event(HINT_EVENT));
}

function subscribeHint(callback: () => void) {
  window.addEventListener(HINT_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(HINT_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}
