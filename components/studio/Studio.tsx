"use client";

import { useState } from "react";
import { contact, presentation } from "@/content/studio";
import Scene from "@/components/studio/Scene";
import Inventory from "@/components/studio/Inventory";
import ObjectWindow from "@/components/studio/ObjectWindow";

/**
 * La page d'accueil : on arrive directement dans le studio.
 * `openId` retient la fenêtre ouverte (un objet, "contact", ou aucune).
 */
export default function Studio() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="min-h-svh bg-[#e9e7e1] text-w-ink">
      <main
        id="contenu"
        className="pb-[calc(var(--bar-h)+24px)] pl-4 pr-[calc(76px+16px)] pt-6 lg:pl-10 lg:pr-[calc(76px+40px)] lg:pt-10"
      >
        <div className="mx-auto max-w-6xl">
          {/* La présentation, visible tout de suite */}
          <header className="max-w-2xl">
            <h1 className="text-2xl font-bold leading-tight lg:text-3xl">{presentation.hello}</h1>
            <p className="mt-2 text-[15px] leading-relaxed lg:text-base">{presentation.text}</p>
            <p className="mt-4 font-semibold">{presentation.invitation}</p>
          </header>

          <div className="mt-6 lg:mt-8">
            <Scene onOpen={setOpenId} />
          </div>
        </div>
      </main>

      <Inventory openId={openId} onOpen={setOpenId} />

      {/* La barre de contact, toujours visible : la machine à écrire */}
      <div className="fixed inset-x-0 bottom-0 z-30 h-[var(--bar-h)] border-t-[1.5px] border-w-ink bg-white pb-[env(safe-area-inset-bottom)]">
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

      <ObjectWindow openId={openId} onChange={setOpenId} onClose={() => setOpenId(null)} />
    </div>
  );
}
