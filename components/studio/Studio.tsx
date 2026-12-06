"use client";

import { useState, type CSSProperties } from "react";
import { contact, presentation } from "@/content/studio";
import Scene from "@/components/studio/Scene";
import Inventory from "@/components/studio/Inventory";
import ObjectWindow from "@/components/studio/ObjectWindow";

/**
 * La page d'accueil : on arrive directement dans le studio.
 * `openId` retient la fenêtre ouverte (un objet, "contact", ou aucune).
 * `evening` : la boule à facettes a été cliquée, le studio passe en version « soirée ».
 */
export default function Studio() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [evening, setEvening] = useState(false);

  /** Ouvre une fenêtre ; la boule à facettes fait aussi passer le studio en soirée */
  function openObject(id: string) {
    if (id === "boule") setEvening(true);
    setOpenId(id);
  }

  /** Clic dans le studio : un second clic sur la boule rallume la lumière */
  function openFromStudio(id: string) {
    if (id === "boule" && evening) {
      setEvening(false);
      return;
    }
    openObject(id);
  }

  return (
    <div className="studio-page min-h-svh overflow-clip text-w-ink">
      {/* Le fond de la page : un après-midi ensoleillé (rayons et poussières dorées) ;
          en soirée, le décor violet nuit passe par-dessus en fondu */}
      <div aria-hidden="true" className="page-bg pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        {SUN_RAYS.map((ray, i) => (
          <div
            key={i}
            className="sun-ray"
            style={{ height: ray.height, rotate: `${ray.angle}deg`, animationDelay: `${ray.delay}s` }}
          />
        ))}
        {SUN_DUST.map((dust, i) => (
          <span
            key={i}
            className="sun-dust"
            style={
              {
                left: `${dust.x}%`,
                top: `${dust.y}%`,
                width: dust.size,
                height: dust.size,
                animationDelay: `${dust.delay}s`,
                "--d": `${dust.duration}s`,
              } as CSSProperties
            }
          />
        ))}
        <div className={`page-bg-evening absolute inset-0 ${evening ? "is-on" : ""}`} />
      </div>

      {/* Téléphone : la page tient dans l'écran (au-dessus de l'inventaire et de la barre de contact) ;
          le studio prend toute la hauteur qui reste et défile à l'horizontale. */}
      <main
        id="contenu"
        className="flex h-[calc(100svh-var(--bar-h)-var(--inv-h))] flex-col lg:block lg:h-auto lg:pb-[calc(var(--bar-h)+var(--inv-h))] lg:pt-10"
      >
        <div className="flex h-full flex-col lg:block lg:h-auto">
          {/* La présentation, visible tout de suite */}
          <header
            className={`shrink-0 px-4 pb-3 pt-4 transition-colors duration-500 motion-reduce:transition-none lg:mx-10 lg:max-w-2xl lg:p-0 ${
              evening ? "text-[#fbf3e6] [text-shadow:0_1px_3px_rgb(26_18_40/0.8)]" : "text-[#1d1d1f]"
            }`}
          >
            <h1 className="text-xl font-bold leading-tight lg:text-3xl">{presentation.hello}</h1>
            <p className="mt-1.5 text-sm leading-snug lg:mt-2 lg:text-base lg:leading-relaxed">{presentation.text}</p>
            <p className="mt-2.5 text-sm font-semibold lg:mt-4 lg:text-base">{presentation.invitation}</p>
          </header>

          {/* Ordinateur : le studio prend toute la largeur, avec une petite marge de chaque côté.
              En bas de page, un espace égal aux deux barres fixes laisse voir tout le socle. */}
          <div className="min-h-[300px] flex-1 lg:mt-8 lg:px-[clamp(24px,3vw,64px)]">
            <Scene onOpen={openFromStudio} evening={evening} />
          </div>
        </div>
      </main>

      <Inventory openId={openId} onOpen={openObject} />

      {/* La barre de contact, toujours visible : la machine à écrire */}
      <div className="fixed inset-x-0 bottom-0 z-30 h-[var(--bar-h)] border-t-[1.5px] border-w-ink pb-[env(safe-area-inset-bottom)]">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
          <div
            aria-hidden="true"
            className="studio-ph grid h-11 w-14 shrink-0 place-items-center rounded-lg px-1 text-center font-mono text-[8px] uppercase leading-tight text-w-muted"
          >
            {contact.objectName}
          </div>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => setOpenId("contact")}
            className="btn btn-dark flex-1 lg:max-w-xs"
          >
            {contact.title}
          </button>
        </div>
      </div>

      <ObjectWindow
        openId={openId}
        onChange={openObject}
        onClose={() => setOpenId(null)}
        onLightsOn={() => setEvening(false)}
      />
    </div>
  );
}

/* Les rayons de soleil : angle (en degrés depuis le coin en haut à gauche), épaisseur, décalage de la « respiration » */
const SUN_RAYS = [
  { angle: 14, height: "9vmax", delay: 0 },
  { angle: 27, height: "14vmax", delay: -3 },
  { angle: 41, height: "8vmax", delay: -5.5 },
  { angle: 55, height: "12vmax", delay: -1.5 },
];

/* Une vingtaine de poussières dorées, placées dans la diagonale des rayons (positions fixes, pas de hasard) */
const SUN_DUST = Array.from({ length: 20 }, (_, i) => {
  const along = 8 + ((i * 47) % 84); // de 8 % à 92 % le long de la diagonale
  const offset = ((i * 29) % 30) - 15; // un peu de part et d'autre
  return {
    x: Math.min(96, Math.max(2, along + offset * 0.6)),
    y: Math.min(94, Math.max(4, along * 0.75 - offset)),
    size: 2 + (i % 4), // de 2 à 5 px
    duration: 14 + (i % 5) * 3,
    delay: -((i * 1.7) % 14),
  };
});
