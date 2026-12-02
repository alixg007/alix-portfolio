import type { CSSProperties } from "react";
import { mug, objects, spaces, type SpaceId } from "@/content/studio";

/**
 * Le studio vu en coupe : bureau, salon et kitchenette côte à côte (ordinateur),
 * empilés (téléphone). En attendant les images de Spline, chaque espace est un bloc gris
 * où les objets sont des boutons étiquetés.
 *
 * Emplacement des objets dans leur espace, en % (même calcul sur téléphone et ordinateur).
 * Quand les images arriveront, il suffira d'ajuster ces chiffres pour coller aux objets.
 */
const placement: Record<string, { left: string; top: string }> = {
  // Bureau
  diplomes: { left: "6%", top: "5%" },
  liege: { left: "62%", top: "8%" },
  "double-ecran": { left: "26%", top: "23%" },
  manuscrit: { left: "5%", top: "43%" },
  camera: { left: "60%", top: "61%" },
  casier: { left: "8%", top: "66%" },
  imprimante: { left: "50%", top: "83%" },
  // Salon
  vinyles: { left: "6%", top: "12%" },
  boule: { left: "58%", top: "5%" },
  projecteur: { left: "38%", top: "33%" },
  valise: { left: "8%", top: "58%" },
  table: { left: "48%", top: "74%" },
  // Kitchenette
  frigo: { left: "58%", top: "10%" },
  casserole: { left: "8%", top: "34%" },
  four: { left: "44%", top: "64%" },
};
// Sur ordinateur, les trois espaces forment une seule bande : seuls les bords extérieurs sont arrondis,
// et un mur clair sépare les pièces
const edgeRounding = ["lg:rounded-l-2xl", "lg:border-x-4 lg:border-white/70", "lg:rounded-r-2xl"];
const mugPlacement = { left: "56%", top: "39%", maxWidth: "40%" };

export default function Scene({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <div className="grid gap-3 lg:grid-cols-3 lg:items-end lg:gap-0">
      {spaces.map((space, index) => (
        <section
          key={space.id}
          aria-labelledby={`espace-${space.id}`}
          className="space-reveal"
          style={{ "--i": index } as CSSProperties}
        >
          <h2 id={`espace-${space.id}`} className="mb-1.5 px-1 text-sm font-bold lg:px-3">
            {space.name}
            <span className="font-normal text-w-muted"> : {space.role}</span>
          </h2>

          <div className={`studio-ph relative aspect-[3/4] overflow-hidden rounded-2xl lg:aspect-[4/5] lg:rounded-none ${edgeRounding[index]}`}>
            <p
              aria-hidden="true"
              className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-wide text-w-muted"
            >
              Image : {spaceImageLabel[space.id]}
            </p>

            <ul>
              {objects
                .filter((object) => object.space === space.id)
                .map((object) => (
                  <li key={object.id} className="absolute" style={placement[object.id]}>
                    <button
                      type="button"
                      onClick={() => onOpen(object.id)}
                      aria-haspopup="dialog"
                      aria-label={object.name}
                      className="flex min-h-11 items-center rounded-lg border-[1.5px] border-w-ink bg-white px-3 text-[13px] font-semibold leading-tight text-w-ink shadow-[3px_3px_0_var(--color-w-ink)] transition-transform hover:-translate-y-0.5 active:translate-y-0 active:shadow-[1px_1px_0_var(--color-w-ink)]"
                    >
                      {object.short}
                    </button>
                  </li>
                ))}

              {space.id === "bureau" && (
                // Le mug n'est pas cliquable : il situe d'un coup d'œil
                <li className="absolute" style={mugPlacement}>
                  <p className="rounded-lg border-[1.5px] border-dashed border-w-ink/50 bg-white/70 px-2 py-1 text-[11px] leading-tight text-w-ink">
                    <span className="font-semibold">{mug.name}</span>
                    <br />
                    {mug.label}
                  </p>
                </li>
              )}
            </ul>
          </div>
        </section>
      ))}
    </div>
  );
}

const spaceImageLabel: Record<SpaceId, string> = {
  bureau: "le bureau",
  salon: "le salon",
  kitchenette: "la kitchenette",
};
