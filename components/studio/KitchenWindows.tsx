"use client";

import { useRef, useState, useSyncExternalStore, type PointerEvent } from "react";
import { casserole, four, frigo } from "@/content/studio";

/**
 * Le contenu des fenêtres de la kitchenette, d'après docs/popups/ (Casserole, Four, Frigo).
 */

/* ───────── Casserole « Ça mijote » : chaque case cochée monte une couche ───────── */

// Les couches du plat, du fond vers le dessus : chaque case cochée ajoute la suivante
const layerClasses = ["layer-tomato", "layer-bechamel", "layer-pasta", "layer-cheese"];

export function CasseroleWindow({ onContact }: { onContact: () => void }) {
  const [checked, setChecked] = useState([false, false, false, false]);
  const count = checked.filter(Boolean).length;
  const done = count === checked.length;

  return (
    <div className="flex flex-col gap-3">
      <fieldset className="flex flex-col gap-1.5">
        <legend className="mb-1.5 font-mono text-[10px] uppercase text-w-muted">{casserole.label}</legend>
        {casserole.items.map((item, i) => (
          <label
            key={item}
            className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border-[1.5px] border-w-ink/20 bg-white px-3 py-1.5 has-[:checked]:border-w-ink has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-li-blue"
          >
            <input
              type="checkbox"
              checked={checked[i]}
              onChange={() => setChecked(checked.map((value, j) => (j === i ? !value : value)))}
              className="peer sr-only"
            />
            <span
              aria-hidden="true"
              className="grid size-6 shrink-0 place-items-center rounded-md border-[1.5px] border-w-ink text-sm font-bold peer-checked:bg-w-ink peer-checked:text-white"
            >
              {checked[i] ? "✓" : ""}
            </span>
            <span className="text-sm leading-snug peer-checked:text-w-muted">{item}</span>
          </label>
        ))}
      </fieldset>

      {/* Le plat à gratin de mamie : les couches montent une à une */}
      <div className="flex flex-col items-center">
        <p aria-hidden="true" className={`steam h-6 font-mono text-sm text-w-muted ${done ? "" : "invisible"}`}>
          ~ ~ ~
        </p>
        <div className="relative w-56">
          <div className="flex h-28 flex-col-reverse overflow-hidden rounded-b-[28px] border-[3px] border-t-0 border-[#9c4a2e] bg-[#f6efe3] px-1.5 pb-1.5">
            {layerClasses.slice(0, count).map((layer) => (
              <span key={layer} aria-hidden="true" className={`layer-in mt-0.5 h-[22px] shrink-0 rounded-md ${layer}`} />
            ))}
          </div>
          {/* La petite feuille de basilic : la cerise sur le gâteau */}
          {done && <span aria-hidden="true" className="basil magnet-in absolute left-1/2 top-1 -translate-x-1/2" />}
          <span aria-hidden="true" className="absolute -left-4 top-3 h-3 w-4 rounded-l-full bg-[#9c4a2e]" />
          <span aria-hidden="true" className="absolute -right-4 top-3 h-3 w-4 rounded-r-full bg-[#9c4a2e]" />
        </div>
        <p className="mt-1 font-mono text-[10px] uppercase text-w-muted">{casserole.dish}</p>
      </div>

      <div aria-live="polite">
        {done ? (
          <div className="flex items-center justify-between gap-3 rounded-xl bg-[#fff3d6] p-3">
            <p className="font-bold">{casserole.done}</p>
            <button type="button" onClick={onContact} className="btn btn-dark">
              {casserole.doneButton}
            </button>
          </div>
        ) : (
          <p className="text-center text-sm text-w-muted">
            {count === 0 ? casserole.empty : casserole.remaining(checked.length - count)}
          </p>
        )}
      </div>

      <p className="border-t border-dashed border-w-line pt-2.5 text-xs text-w-muted">{casserole.bottomLine}</p>
    </div>
  );
}

/* ───────── Four : des plats plus ou moins dorés ───────── */

export function FourWindow() {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm">{four.intro}</p>
      <div className="rounded-2xl bg-[#2b2b2d] p-3">
        <div className="mb-2 flex items-center justify-between">
          <span aria-hidden="true" className="flex gap-2">
            <span className="size-5 rounded-full border-2 border-[#888] bg-[#444]" />
            <span className="size-5 rounded-full border-2 border-[#888] bg-[#444]" />
          </span>
          <span className="font-mono text-[10px] uppercase text-white/80">{four.timer}</span>
        </div>
        {/* La vitre du four, éclairée de l'intérieur */}
        <ul className="oven-glow flex justify-around gap-2 rounded-xl border-4 border-[#444] p-3">
          {four.dishes.map((dish) => {
            const content = (
              <>
                <span
                  aria-hidden="true"
                  className="h-8 w-16 rounded-b-2xl rounded-t-md border-2 border-[#9c4a2e]"
                  style={{ background: `color-mix(in srgb, #c9792c ${Math.round(dish.doneness * 100)}%, #f3e3b8)` }}
                />
                <b className="text-xs leading-tight text-white">{dish.name}</b>
                <span className="text-[10px] text-white/80">{dish.status}</span>
              </>
            );
            return (
              <li key={dish.name} className="flex-1">
                {dish.url ? (
                  <a
                    href={dish.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex min-h-11 flex-col items-center gap-1 text-center"
                  >
                    {content}
                    <span className="sr-only"> (nouvel onglet)</span>
                  </a>
                ) : (
                  <div className="flex flex-col items-center gap-1 text-center">{content}</div>
                )}
              </li>
            );
          })}
        </ul>
        <div aria-hidden="true" className="mx-auto mt-2 h-1.5 w-1/2 rounded-full bg-[#888]" />
      </div>
    </div>
  );
}

/* ───────── Frigo : des aimants au choix, qu'on colle et qu'on déplace ───────── */

/** Un aimant sur la porte : quel aimant (k), sa position en % (x, y) et son inclinaison (r) */
type PlacedMagnet = { k: number; x: number; y: number; r: number };

const FRIDGE_KEY = "studio-frigo-aimants";
const FRIDGE_EVENT = "studio-frigo";
const MAX_MAGNETS = 12;
// Emplacements proposés pour les nouveaux aimants : gauche %, haut %, inclinaison
const slots: [number, number, number][] = [
  [6, 6, -8], [38, 10, 6], [64, 5, -3], [10, 32, 4], [42, 36, -6], [66, 30, 8],
  [5, 58, -5], [36, 62, 3], [62, 57, -7], [18, 80, 10], [48, 82, -2], [66, 78, 5],
];
// Limites pour qu'un aimant reste sur la porte (il fait environ 30 % de large)
const MAX_X = 68;
const MAX_Y = 86;
const EMPTY: PlacedMagnet[] = [];
let fridgeInMemory: PlacedMagnet[] | null = null;
let fridgeCache: { raw: string | null; value: PlacedMagnet[] } = { raw: null, value: EMPTY };

const clamp = (value: number, max: number) => Math.min(Math.max(value, 0), max);

function parseFridge(raw: string | null): PlacedMagnet[] {
  const parsed: unknown = raw ? JSON.parse(raw) : [];
  if (!Array.isArray(parsed)) return EMPTY;
  return parsed
    .map((item, i): PlacedMagnet | null => {
      // Ancien format (juste le numéro de l'aimant) : on lui donne un emplacement
      if (typeof item === "number") {
        const [x, y, r] = slots[i % slots.length];
        return { k: item, x, y, r };
      }
      if (item && typeof item === "object") {
        const { k, x, y, r } = item as Record<string, unknown>;
        if ([k, x, y, r].every((v) => typeof v === "number" && Number.isFinite(v))) {
          return { k: k as number, x: clamp(x as number, MAX_X), y: clamp(y as number, MAX_Y), r: r as number };
        }
      }
      return null;
    })
    .filter((m): m is PlacedMagnet => m !== null && Number.isInteger(m.k) && m.k >= 0 && m.k < frigo.magnets.length)
    .slice(-MAX_MAGNETS);
}

function readFridge(): PlacedMagnet[] {
  if (fridgeInMemory) return fridgeInMemory;
  try {
    const raw = window.localStorage.getItem(FRIDGE_KEY);
    // Même texte enregistré → même tableau (React l'exige pour ne pas redessiner en boucle)
    if (raw !== fridgeCache.raw) fridgeCache = { raw, value: parseFridge(raw) };
    return fridgeCache.value;
  } catch {
    return EMPTY;
  }
}

function saveFridge(value: PlacedMagnet[]) {
  try {
    window.localStorage.setItem(FRIDGE_KEY, JSON.stringify(value));
  } catch {
    // Navigation privée : les aimants restent seulement pendant la visite
    fridgeInMemory = value;
  }
  window.dispatchEvent(new Event(FRIDGE_EVENT));
}

function subscribeFridge(callback: () => void) {
  window.addEventListener(FRIDGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(FRIDGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function FrigoWindow() {
  const placed = useSyncExternalStore(subscribeFridge, readFridge, () => EMPTY);
  const doorRef = useRef<HTMLDivElement>(null);
  // Pendant qu'on déplace un aimant : sa position provisoire, et l'écart entre le doigt et son coin
  const [drag, setDrag] = useState<{ index: number; x: number; y: number; dx: number; dy: number } | null>(null);

  function addMagnet(k: number) {
    const [x, y, r] = slots[placed.length % slots.length];
    // Au-delà de 12, le plus ancien laisse sa place
    saveFridge([...placed, { k, x, y, r }].slice(-MAX_MAGNETS));
  }

  function moveMagnet(index: number, x: number, y: number) {
    saveFridge(placed.map((m, i) => (i === index ? { ...m, x: clamp(x, MAX_X), y: clamp(y, MAX_Y) } : m)));
  }

  function toPercent(event: PointerEvent<HTMLButtonElement>) {
    const box = doorRef.current?.getBoundingClientRect();
    if (!box) return { x: 0, y: 0 };
    return { x: ((event.clientX - box.left) / box.width) * 100, y: ((event.clientY - box.top) / box.height) * 100 };
  }

  return (
    <div className="flex flex-col gap-3">
      {/* La porte du frigo */}
      <div
        ref={doorRef}
        className="relative mx-auto h-64 w-full max-w-72 touch-none rounded-2xl border-[1.5px] border-[#bfc6c9] bg-gradient-to-br from-[#f4f7f8] to-[#dfe6e9] shadow-inner"
      >
        <span aria-hidden="true" className="absolute right-3 top-1/2 h-16 w-2 -translate-y-1/2 rounded-full bg-[#aab3b7]" />
        <ul aria-label="Aimants sur la porte" className="absolute inset-0">
          {placed.map((m, index) => {
            const magnet = frigo.magnets[m.k];
            const isDragged = drag?.index === index;
            const x = isDragged ? drag.x : m.x;
            const y = isDragged ? drag.y : m.y;
            return (
              <li key={index} className="absolute" style={{ left: `${x}%`, top: `${y}%`, zIndex: isDragged ? 10 : undefined }}>
                <button
                  type="button"
                  aria-label={`Aimant ${magnet.short} : ${magnet.label}. ${frigo.moveHelp}`}
                  onPointerDown={(event) => {
                    event.currentTarget.setPointerCapture(event.pointerId);
                    const p = toPercent(event);
                    setDrag({ index, x: m.x, y: m.y, dx: p.x - m.x, dy: p.y - m.y });
                  }}
                  onPointerMove={(event) => {
                    if (!isDragged) return;
                    const p = toPercent(event);
                    setDrag({ ...drag, x: clamp(p.x - drag.dx, MAX_X), y: clamp(p.y - drag.dy, MAX_Y) });
                  }}
                  onPointerUp={() => {
                    if (!isDragged) return;
                    moveMagnet(index, drag.x, drag.y);
                    setDrag(null);
                  }}
                  onPointerCancel={() => setDrag(null)}
                  onKeyDown={(event) => {
                    const step = 4;
                    const moves: Record<string, [number, number]> = {
                      ArrowLeft: [-step, 0],
                      ArrowRight: [step, 0],
                      ArrowUp: [0, -step],
                      ArrowDown: [0, step],
                    };
                    const move = moves[event.key];
                    if (!move) return;
                    event.preventDefault();
                    moveMagnet(index, m.x + move[0], m.y + move[1]);
                  }}
                  className={`magnet-in flex min-h-11 min-w-11 cursor-grab touch-none select-none items-center justify-center rounded-lg px-2.5 py-1 text-[11px] font-bold leading-tight text-white active:cursor-grabbing ${
                    isDragged ? "shadow-[3px_6px_8px_rgba(0,0,0,0.35)]" : "shadow-[1px_2px_3px_rgba(0,0,0,0.3)]"
                  }`}
                  style={{ background: magnet.color, rotate: `${isDragged ? 0 : m.r}deg`, scale: isDragged ? "1.08" : undefined }}
                >
                  {magnet.short}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <p aria-live="polite" className="text-center text-sm font-semibold">
        {frigo.counter(placed.length)}
      </p>
      {placed.length > 0 && <p className="-mt-2 text-center text-xs text-w-muted">{frigo.dragHint}</p>}

      <div role="group" aria-label={frigo.chooseLabel} className="grid grid-cols-2 gap-2">
        {frigo.magnets.map((magnet, k) => (
          <button
            key={magnet.short}
            type="button"
            onClick={() => addMagnet(k)}
            className="flex min-h-11 flex-col items-start rounded-xl border-[1.5px] border-w-ink/20 bg-white px-3 py-2 text-left hover:border-w-ink"
          >
            <span className="flex items-center gap-1.5 text-xs font-bold">
              <span aria-hidden="true" className="size-2.5 rounded-full" style={{ background: magnet.color }} />
              {magnet.short}
            </span>
            <span className="text-[12px] leading-snug text-w-muted">« {magnet.label} »</span>
          </button>
        ))}
      </div>
    </div>
  );
}
