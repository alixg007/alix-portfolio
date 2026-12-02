"use client";

import { useRef, useState, type SyntheticEvent } from "react";
import { objects, ui } from "@/content/studio";

/**
 * L'inventaire : une colonne à droite qui liste les objets cliquables,
 * avec ▲ ▼ pour défiler. Sur ordinateur, le titre de la fenêtre apparaît au survol.
 */
export default function Inventory({
  openId,
  onOpen,
}: {
  openId: string | null;
  onOpen: (id: string) => void;
}) {
  const listRef = useRef<HTMLUListElement>(null);
  // L'étiquette de survol vit hors de la liste (qui défile et couperait tout ce qui dépasse)
  const [tip, setTip] = useState<{ label: string; top: number } | null>(null);

  function scroll(direction: 1 | -1) {
    const list = listRef.current;
    if (!list) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollBy({ top: direction * list.clientHeight * 0.7, behavior: reduce ? "auto" : "smooth" });
  }

  function showTip(event: SyntheticEvent<HTMLButtonElement>, label: string) {
    const box = event.currentTarget.getBoundingClientRect();
    setTip({ label, top: box.top + box.height / 2 });
  }

  return (
    <>
      <nav
        aria-label={ui.inventory}
        className="fixed right-0 top-0 z-20 flex w-[76px] flex-col items-center gap-2 bg-w-ink py-2.5 bottom-[var(--bar-h)]"
      >
        <button
          type="button"
          aria-label={ui.inventoryUp}
          onClick={() => scroll(-1)}
          className="grid size-11 shrink-0 place-items-center rounded-full border-[1.5px] border-white text-white hover:bg-white/15"
        >
          <span aria-hidden="true">▲</span>
        </button>

        <ul
          ref={listRef}
          onScroll={() => setTip(null)}
          className="no-scrollbar flex min-h-0 w-full flex-1 flex-col items-center gap-2 overflow-y-auto px-1.5 py-0.5"
        >
          {objects.map((object) => {
            const active = openId === object.id;
            return (
              <li key={object.id} className="w-full">
                <button
                  type="button"
                  onClick={() => onOpen(object.id)}
                  aria-haspopup="dialog"
                  aria-label={`${object.name} : ${object.title}`}
                  onMouseEnter={(event) => showTip(event, object.title)}
                  onMouseLeave={() => setTip(null)}
                  onFocus={(event) => showTip(event, object.title)}
                  onBlur={() => setTip(null)}
                  className={`flex min-h-11 w-full items-center justify-center rounded-lg border-[1.5px] px-1 text-center text-[11px] font-semibold leading-tight hyphens-auto ${
                    active
                      ? "border-w-red bg-white text-w-ink"
                      : "border-dashed border-white/60 text-white hover:border-solid hover:border-white"
                  }`}
                >
                  {object.short}
                </button>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          aria-label={ui.inventoryDown}
          onClick={() => scroll(1)}
          className="grid size-11 shrink-0 place-items-center rounded-full border-[1.5px] border-white text-white hover:bg-white/15"
        >
          <span aria-hidden="true">▼</span>
        </button>
      </nav>

      {/* Étiquette de survol : ordinateur seulement (sur téléphone, le nom est le titre de la fenêtre) */}
      {tip && (
        <p
          aria-hidden="true"
          style={{ top: tip.top }}
          className="pointer-events-none fixed right-[84px] z-20 hidden -translate-y-1/2 whitespace-nowrap rounded-lg border-[1.5px] border-w-ink bg-white px-2.5 py-1.5 text-xs font-semibold text-w-ink shadow-[3px_3px_0_var(--color-w-ink)] lg:block"
        >
          {tip.label}
        </p>
      )}
    </>
  );
}
