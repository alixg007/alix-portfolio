"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { contact, objects, soon, ui } from "@/content/studio";
import {
  CameraWindow,
  CasierWindow,
  ContactWindow,
  DiplomesWindow,
  DoubleEcranWindow,
  ImprimanteWindow,
  LiegeWindow,
  ManuscritWindow,
} from "@/components/studio/BureauWindows";

/** Les objets du bureau qui ont déjà leur fenêtre ; les autres affichent « Bientôt » */
const bureauContent: Record<string, () => ReactNode> = {
  "double-ecran": () => <DoubleEcranWindow />,
  camera: () => <CameraWindow />,
  manuscrit: () => <ManuscritWindow />,
  casier: () => <CasierWindow />,
  diplomes: () => <DiplomesWindow />,
  liege: () => <LiegeWindow />,
  imprimante: () => <ImprimanteWindow />,
};

/**
 * La fenêtre des objets. On utilise la balise <dialog> du navigateur en mode « modal » :
 * le reste de la page devient inaccessible (le focus reste piégé dans la fenêtre),
 * Échap ferme, et le studio est assombri derrière (::backdrop dans globals.css).
 */
export default function ObjectWindow({
  openId,
  onChange,
  onClose,
}: {
  /** "contact" pour la machine à écrire, l'id d'un objet, ou null si fermée */
  openId: string | null;
  onChange: (id: string) => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (openId && !dialog.open) dialog.showModal();
    if (!openId && dialog.open) dialog.close();
  }, [openId]);

  const isContact = openId === "contact";
  const index = objects.findIndex((object) => object.id === openId);
  const object = index >= 0 ? objects[index] : null;
  const previous = objects[(index - 1 + objects.length) % objects.length];
  const next = objects[(index + 1) % objects.length];

  const name = isContact ? contact.objectName : object?.name;
  const title = isContact ? contact.title : object?.title;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="fenetre-titre"
      onClose={onClose}
      // Un clic sur la zone assombrie (en dehors de la fenêtre) ferme aussi
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
      className="studio-dialog"
    >
      {openId && (
        <div className="flex max-h-[inherit] min-h-0 flex-col">
          {/* En haut : l'illustration de l'objet, le titre, Fermer */}
          <div className="flex shrink-0 items-center gap-3 px-4 py-2.5">
            <div
              aria-hidden="true"
              className="studio-ph grid size-16 shrink-0 place-items-center rounded-xl p-1 text-center font-mono text-[9px] uppercase leading-tight text-w-muted"
            >
              {name}
            </div>
            <h2 id="fenetre-titre" className="min-w-0 flex-1 text-lg font-bold leading-tight">
              {title}
            </h2>
            <button
              type="button"
              aria-label={ui.close}
              onClick={() => dialogRef.current?.close()}
              className="grid size-11 shrink-0 place-items-center rounded-full border-[1.5px] border-w-ink bg-white text-lg hover:bg-w-bg"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>

          {/* Au milieu : le contenu, qui défile si besoin. La clé remet tout à zéro à chaque objet. */}
          <div key={openId} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-4 pt-1">
            {isContact ? (
              <ContactWindow />
            ) : bureauContent[openId] ? (
              bureauContent[openId]()
            ) : (
              <Soon name={name ?? ""} />
            )}
          </div>

          {/* En bas : objet précédent / suivant */}
          {object && (
            <div className="flex shrink-0 gap-2 border-t-[1.5px] border-[#e3e3e3] px-4 pb-4 pt-3">
              <button
                type="button"
                onClick={() => onChange(previous.id)}
                aria-label={`${ui.previous.replace("← ", "")} : ${previous.name}`}
                className="btn flex-1 px-2 text-[13px]"
              >
                {ui.previous}
              </button>
              <button
                type="button"
                onClick={() => onChange(next.id)}
                aria-label={`${ui.next.replace(" →", "")} : ${next.name}`}
                className="btn btn-dark flex-1 px-2 text-[13px]"
              >
                {ui.next}
              </button>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}

function Soon({ name }: { name: string }) {
  return (
    <div className="studio-ph grid min-h-40 place-items-center rounded-xl p-4 text-center">
      <p>
        <span className="block font-mono text-[10px] uppercase tracking-wide text-w-muted">{name}</span>
        <span className="mt-1 block text-xl font-bold">{soon}</span>
      </p>
    </div>
  );
}
