"use client";

import { useRef, useSyncExternalStore, type CSSProperties } from "react";
import Image from "next/image";
import { foreground, mug, objects, spaces, studioImage, studioSettings, ui, type Zone } from "@/content/studio";
// Import direct des images : Next.js connaît leur taille et crée un petit aperçu flou
// qui s'affiche le temps du chargement.
import studioJour from "@/public/studio/studio-jour.png";
import studioSoiree from "@/public/studio/studio-soiree.png";

/**
 * Le studio : une seule image pour tout le diorama (bureau, salon, kitchenette).
 *
 * - Ordinateur : l'image s'affiche en entier, à la largeur de la page.
 * - Téléphone : l'image prend la hauteur disponible et défile à l'horizontale,
 *   avec un léger aimant sur chaque espace (voir .studio-strip dans globals.css).
 * Les proportions de l'image ne sont jamais déformées.
 *
 * `evening` : la version « soirée » apparaît en fondu par-dessus celle de jour.
 */
export default function Scene({ onOpen, evening }: { onOpen: (id: string) => void; evening: boolean }) {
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
        className={`studio-strip no-scrollbar h-full lg:h-auto ${studioSettings.showZones ? "zones-shown" : ""}`}
      >
        <div
          className="studio-image space-reveal relative overflow-hidden lg:rounded-2xl"
          style={{ "--w": studioImage.width, "--h": studioImage.height } as CSSProperties}
        >
          {/* L'image de jour : chargée en priorité, avec un aperçu flou en attendant */}
          <Image
            src={studioJour}
            alt={studioImage.alt}
            fill
            preload
            placeholder="blur"
            sizes="(min-width: 1024px) 100vw, 170vh"
            className="object-contain"
          />
          {/* L'image de soirée, exactement par-dessus : visible quand la boule est cliquée */}
          <Image
            src={studioSoiree}
            alt=""
            aria-hidden="true"
            fill
            sizes="(min-width: 1024px) 100vw, 170vh"
            className={`evening-layer object-contain ${evening ? "is-on" : ""}`}
          />

          {/* Points où le défilement s'aimante sur téléphone (un par espace) */}
          {spaces.map((space) => (
            <span key={space.id} aria-hidden="true" className="snap-point" style={{ left: `${space.snap}%` }} />
          ))}

          {/* Le nom de chaque espace : une petite étiquette discrète */}
          {spaces.map((space) => (
            <h2
              key={space.id}
              id={`espace-${space.id}`}
              style={{ left: `${space.label.left}%`, top: `${space.label.top}%` }}
              className="absolute rounded-md bg-white/85 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-w-ink"
            >
              {space.name}
              <span className="sr-only"> : {space.role}</span>
            </h2>
          ))}

          {/* Les zones cliquables, groupées par espace pour les lecteurs d'écran */}
          {spaces.map((space) => (
            <ul key={space.id} aria-labelledby={`espace-${space.id}`}>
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
          ))}

          {/* Premier plan avec parallaxe (pour plus tard, vide pour l'instant) */}
          {foreground.map((item) => (
            <div
              key={item.src}
              aria-hidden="true"
              className="parallax pointer-events-none absolute"
              style={{ ...zoneStyle(item.zone), "--depth": item.depth } as CSSProperties}
            >
              <Image src={item.src} alt="" fill sizes="40vw" className="object-contain" />
            </div>
          ))}
        </div>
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
