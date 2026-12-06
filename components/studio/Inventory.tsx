"use client";

import { useRef, useState, type SyntheticEvent } from "react";
import { objects, ui } from "@/content/studio";

/**
 * L'inventaire des objets.
 * - Téléphone et tablette : une fine bande en bas de l'écran, juste au-dessus de la barre « Discutons ! ».
 *   Les objets défilent à l'horizontale (au doigt, ou avec ◀ ▶).
 * - Ordinateur (1024 px et plus) : une colonne fixée à droite, objets empilés avec leur nom en entier ;
 *   elle défile verticalement si besoin (molette, pavé tactile ou clavier), avec une fine barre de défilement.
 * Survol ou focus d'un objet : il s'encadre dans le studio (`onHighlight`) et, sur ordinateur,
 * le titre de sa fenêtre apparaît à côté.
 */
export default function Inventory({
  openId,
  onOpen,
  onHighlight,
}: {
  openId: string | null;
  onOpen: (id: string) => void;
  onHighlight: (id: string | null) => void;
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

  // Sur ordinateur, l'étiquette s'affiche à gauche de l'objet (la colonne est collée au bord droit)
  function showTip(event: SyntheticEvent<HTMLButtonElement>, id: string, label: string) {
    const box = event.currentTarget.getBoundingClientRect();
    setTip({ label, left: box.left, top: box.top + box.height / 2 });
    onHighlight(id);
  }

  function hideTip() {
    setTip(null);
    onHighlight(null);
  }

  return (
    <>
      <nav
        aria-label={ui.inventory}
        className="fixed inset-x-0 bottom-[var(--bar-h)] z-20 flex h-[var(--inv-h)] items-center gap-1 bg-w-ink px-1.5 lg:inset-x-auto lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[var(--inv-w)] lg:flex-col lg:items-stretch lg:px-0"
      >
        <button
          type="button"
          aria-label={ui.inventoryUp}
          onClick={() => scroll(-1)}
          className="grid size-11 shrink-0 place-items-center rounded-full text-white hover:bg-white/15 lg:hidden"
        >
          <span aria-hidden="true">◀</span>
        </button>

        <ul
          ref={listRef}
          onScroll={() => setTip(null)}
          className="inventory-list no-scrollbar flex h-full min-w-0 flex-1 items-center gap-1.5 overflow-x-auto overscroll-x-contain lg:flex-col lg:items-start lg:gap-1 lg:overflow-y-auto lg:overflow-x-hidden lg:overscroll-y-contain lg:px-3 lg:py-3"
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
                  onMouseEnter={(event) => showTip(event, object.id, object.title)}
                  onMouseLeave={hideTip}
                  onFocus={(event) => showTip(event, object.id, object.title)}
                  onBlur={hideTip}
                  className={`flex min-h-11 min-w-11 items-center justify-center whitespace-nowrap rounded-full border-[1.5px] px-3 text-xs font-semibold lg:justify-start lg:text-left ${
                    active
                      ? "border-w-red bg-white text-w-ink"
                      : "border-dashed border-white/50 text-white hover:border-solid hover:border-white"
                  }`}
                >
                  {/* Nom court dans la bande du bas, nom en entier dans la colonne de l'ordinateur */}
                  <span className="lg:hidden">{object.short}</span>
                  <span className="hidden lg:inline">{object.name}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          aria-label={ui.inventoryDown}
          onClick={() => scroll(1)}
          className="grid size-11 shrink-0 place-items-center rounded-full text-white hover:bg-white/15 lg:hidden"
        >
          <span aria-hidden="true">▶</span>
        </button>
      </nav>

      {/* Étiquette de survol : ordinateur seulement */}
      {tip && (
        <p
          aria-hidden="true"
          style={{ left: tip.left - 10, top: tip.top }}
          className="pointer-events-none fixed z-30 hidden -translate-x-full -translate-y-1/2 whitespace-nowrap rounded-lg border-[1.5px] border-w-ink bg-white px-2.5 py-1.5 text-xs font-semibold text-w-ink shadow-[3px_3px_0_var(--color-w-ink)] lg:block"
        >
          {tip.label}
        </p>
      )}
    </>
  );
}
