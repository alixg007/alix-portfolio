"use client";

import { useEffect, useRef } from "react";
import { contact, objects, ui } from "@/content/studio";
import {
  AppareilPhotoWindow,
  CasierWindow,
  ContactWindow,
  DiplomesWindow,
  OrdinateurWindow,
  ImprimanteWindow,
  LiegeWindow,
  ManuscritWindow,
} from "@/components/studio/BureauWindows";
import {
  BouleWindow,
  ProjecteurWindow,
  TableWindow,
  ValiseWindow,
  VinylesWindow,
} from "@/components/studio/SalonWindows";
import { CasseroleWindow, FourWindow, FrigoWindow } from "@/components/studio/KitchenWindows";

/** Le contenu de la fenêtre de chaque objet */
function WindowBody({
  id,
  onLightsOn,
  onContact,
}: {
  id: string;
  onLightsOn: () => void;
  onContact: () => void;
}) {
  switch (id) {
    // Bureau
    case "double-ecran": return <OrdinateurWindow />;
    case "camera": return <AppareilPhotoWindow />;
    case "manuscrit": return <ManuscritWindow />;
    case "casier": return <CasierWindow />;
    case "diplomes": return <DiplomesWindow />;
    case "liege": return <LiegeWindow />;
    case "imprimante": return <ImprimanteWindow />;
    // Salon
    case "vinyles": return <VinylesWindow />;
    case "boule": return <BouleWindow onLightsOn={onLightsOn} />;
    case "projecteur": return <ProjecteurWindow />;
    case "valise": return <ValiseWindow />;
    case "table": return <TableWindow />;
    // Kitchenette
    case "casserole": return <CasseroleWindow onContact={onContact} />;
    case "four": return <FourWindow />;
    case "frigo": return <FrigoWindow />;
    // Barre de contact
    case "contact": return <ContactWindow />;
    default: return null;
  }
}

/**
 * La fenêtre des objets. On utilise la balise <dialog> du navigateur en mode « modal » :
 * le reste de la page devient inaccessible (le focus reste piégé dans la fenêtre),
 * Échap ferme, et le studio est assombri derrière (::backdrop dans globals.css).
 */
export default function ObjectWindow({
  openId,
  onChange,
  onClose,
  onLightsOn,
}: {
  /** "contact" pour la machine à écrire, l'id d'un objet, ou null si fermée */
  openId: string | null;
  onChange: (id: string) => void;
  onClose: () => void;
  /** « Rallumer la lumière » : le studio repasse en version de jour */
  onLightsOn: () => void;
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
  // La boule à facettes n'est pas une fenêtre classique : une petite carte sombre, le studio passe en soirée
  const isDisco = openId === "boule";
  function closeWindow() {
    dialogRef.current?.close();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="fenetre-titre"
      onClose={onClose}
      // Un clic sur la zone assombrie (en dehors de la fenêtre) ferme aussi
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
      className={`studio-dialog ${isDisco ? "is-disco" : ""}`}
    >
      {openId && (
        <div className="flex max-h-[inherit] min-h-0 flex-col">
          {/* En haut : l'illustration de l'objet, le titre, Fermer */}
          <div className="flex shrink-0 items-center gap-3 px-4 py-2.5">
            <div
              aria-hidden="true"
              hidden={isDisco}
              className="studio-ph grid size-16 shrink-0 place-items-center rounded-xl p-1 text-center font-mono text-[9px] uppercase leading-tight break-words hyphens-auto text-w-muted"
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
              className={`grid size-11 shrink-0 place-items-center rounded-full border-[1.5px] text-lg ${
                isDisco ? "border-white bg-transparent text-white hover:bg-white/15" : "border-w-ink bg-white hover:bg-w-bg"
              }`}
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>

          {/* Au milieu : le contenu, qui défile si besoin. La clé remet tout à zéro à chaque objet. */}
          <div key={openId} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-4 pt-1">
            <WindowBody
              id={openId}
              onLightsOn={() => {
                onLightsOn();
                closeWindow();
              }}
              onContact={() => onChange("contact")}
            />
          </div>

          {/* En bas : objet précédent / suivant */}
          {object && !isDisco && (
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
