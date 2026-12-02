"use client";

import { useRef, useState, type SyntheticEvent } from "react";
import { objects, ui } from "@/content/studio";

/**
 * L'inventaire : une fine bande en bas de l'écran, juste au-dessus de la barre « Discutons ! ».
 * Les objets défilent à l'horizontale (au doigt, ou avec ◀ ▶).
 * Sur ordinateur, le titre de la fenêtre apparaît au survol ; sur téléphone, il s'affiche
 * en titre de la fenêtre au moment du clic.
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
  const [tip, setTip] = useState<{ label: string; left: number; top: number } | null>(null);

  function scroll(direction: 1 | -1) {
    const list = listRef.current;
    if (!list) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollBy({ left: direction * list.clientWidth * 0.7, behavior: reduce ? "auto" : "smooth" });
  }

  function showTip(event: SyntheticEvent<HTMLButtonElement>, label: string) {
    const box = event.currentTarget.getBoundingClientRect();
    setTip({ label, left: box.left + box.width / 2, top: box.top });
  }

  return (
    <>
      <nav
        aria-label={ui.inventory}
        className="fixed inset-x-0 bottom-[var(--bar-h)] z-20 flex h-[var(--inv-h)] items-center gap-1 bg-w-ink px-1.5"
      >
        <button
          type="button"
          aria-label={ui.inventoryUp}
          onClick={() => scroll(-1)}
          className="grid size-11 shrink-0 place-items-center rounded-full text-white hover:bg-white/15"
        >
          <span aria-hidden="true">◀</span>
        </button>

        <ul
          ref={listRef}
          onScroll={() => setTip(null)}
          className="no-scrollbar flex h-full min-w-0 flex-1 items-center gap-1.5 overflow-x-auto overscroll-x-contain"
        >
          {objects.map((object) => {
            const active = openId === object.id;
            return (
              <li key={object.id} className="shrink-0">
                <button
                  type="button"
                  onClick={() => onOpen(object.id)}
                  aria-haspopup="dialog"
                  aria-label={`${object.name} : ${object.title}`}
                  onMouseEnter={(event) => showTip(event, object.title)}
                  onMouseLeave={() => setTip(null)}
                  onFocus={(event) => showTip(event, object.title)}
                  onBlur={() => setTip(null)}
                  className={`flex min-h-11 min-w-11 items-center justify-center whitespace-nowrap rounded-full border-[1.5px] px-3 text-xs font-semibold ${
                    active
                      ? "border-w-red bg-white text-w-ink"
                      : "border-dashed border-white/50 text-white hover:border-solid hover:border-white"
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
          className="grid size-11 shrink-0 place-items-center rounded-full text-white hover:bg-white/15"
        >
          <span aria-hidden="true">▶</span>
        </button>
      </nav>

      {/* Étiquette de survol : ordinateur seulement */}
      {tip && (
        <p
          aria-hidden="true"
          style={{ left: tip.left, top: tip.top - 8 }}
          className="pointer-events-none fixed z-30 hidden -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-lg border-[1.5px] border-w-ink bg-white px-2.5 py-1.5 text-xs font-semibold text-w-ink shadow-[3px_3px_0_var(--color-w-ink)] lg:block"
        >
          {tip.label}
        </p>
      )}
    </>
  );
}
