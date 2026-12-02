"use client";

import { useState } from "react";
import { boule, projecteur, spotifyPlaylist, table, valise, vinyles } from "@/content/studio";

/**
 * Le contenu des fenêtres du salon, d'après docs/popups/ (Jukebox, Boule, Projecteur, Valise, Rummikub).
 */

/* ───────── Meuble à vinyles ───────── */

export function VinylesWindow() {
  const [selected, setSelected] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const group = selected === null ? null : vinyles.groups[vinyles.figures[selected].group];

  return (
    <div className="flex flex-col gap-3">
      {/* La bulle de la figurine choisie */}
      <div aria-live="polite" className="min-h-24 rounded-2xl border-[1.5px] border-w-ink bg-white p-3">
        {group ? (
          <>
            <p className="font-mono text-[10px] uppercase text-w-muted">{group.title}</p>
            <p className="mt-0.5 text-lg font-bold italic leading-tight">{group.song}</p>
            {group.url ? (
              <a
                href={group.url}
                target="_blank"
                rel="noreferrer"
                className="mt-1.5 inline-flex min-h-11 items-center font-semibold text-[#1db954] underline-offset-2 hover:underline"
              >
                {vinyles.listen}
                <span className="sr-only"> (nouvel onglet)</span>
              </a>
            ) : (
              <p className="mt-1.5 text-sm">
                {vinyles.listen} <span className="font-mono text-[10px] text-w-muted">{vinyles.listenMissing}</span>
              </p>
            )}
          </>
        ) : (
          <p className="grid h-full min-h-[4.5rem] place-items-center text-center text-sm text-w-muted">{vinyles.hint}</p>
        )}
      </div>

      {/* Le dessus du meuble : six figurines, de gauche à droite */}
      <div className="relative">
        <span aria-hidden="true" className="absolute left-[11%] -top-3 text-sm">
          ♪
        </span>
        <ul className="flex items-end justify-between gap-1 px-1">
          {vinyles.figures.map((figure, index) => {
            const lit = group?.lit.includes(index) ?? false;
            return (
              <li key={figure.name} className="min-w-0 flex-1">
                <button
                  type="button"
                  aria-label={figure.full}
                  aria-pressed={selected === index}
                  onClick={() => setSelected(selected === index ? null : index)}
                  className="figure flex min-h-11 w-full flex-col items-center gap-0.5"
                >
                  <span
                    aria-hidden="true"
                    className={`size-4 rounded-full border-[1.5px] border-w-ink ${lit ? "bg-[#ffd36b]" : "bg-[#efe6d8]"}`}
                  />
                  <span
                    aria-hidden="true"
                    className={`h-6 w-5 rounded-t-lg border-[1.5px] border-w-ink ${lit ? "bg-[#f7a715]" : "bg-[#cfc6b8]"}`}
                  />
                  <span
                    aria-hidden="true"
                    className="max-w-full truncate text-[10px] font-semibold leading-tight"
                  >
                    {figure.name}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Le meuble : la platine dans la niche de gauche, les vinyles rangés à droite */}
      <div className="wood flex gap-2 rounded-xl p-2.5">
        <div className="relative flex flex-1 items-center gap-3 rounded-lg bg-[#3b2a1d] p-3">
          <div aria-hidden="true" className="grid size-20 shrink-0 place-items-center rounded-full bg-[#111]">
            <div className={`vinyl grid size-[72px] place-items-center rounded-full ${playing ? "is-spinning" : ""}`}>
              <span className="size-5 rounded-full bg-[#c8372d]" />
            </div>
          </div>
          <button
            type="button"
            onClick={() => setPlaying(!playing)}
            aria-pressed={playing}
            aria-label={playing ? vinyles.stop : vinyles.play}
            className="grid size-12 shrink-0 place-items-center rounded-full bg-[#c8372d] text-lg text-white shadow-[0_3px_0_#8c1c16] active:translate-y-0.5 active:shadow-none"
          >
            <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span>
          </button>
        </div>
        <div aria-hidden="true" className="flex w-16 items-end gap-[3px] rounded-lg bg-[#3b2a1d] p-2">
          {["#c8372d", "#266d9d", "#f7a715", "#1d1d1f", "#6a9a6e", "#e0644f", "#f2d48a"].map((color) => (
            <span key={color} className="h-full flex-1 rounded-sm" style={{ background: color }} />
          ))}
        </div>
      </div>

      {/* Le lecteur Spotify officiel, format compact : il n'existe qu'une fois la platine lancée */}
      {playing && (
        <iframe
          title={vinyles.playerTitle}
          src={spotifyPlaylist.embed}
          height={152}
          className="w-full rounded-xl border-0"
          allow="clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        />
      )}
    </div>
  );
}

/* ───────── Boule à facettes : une petite carte, le salon passe en mode sombre ───────── */

export function BouleWindow({ onLightsOn }: { onLightsOn: () => void }) {
  return (
    <div className="flex flex-col gap-3">
      <ol className="flex flex-col gap-2">
        {boule.tracks.map((track, index) => (
          <li key={track.title} className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-white/60">{index + 1}</span>
            <span>
              <b>{track.title}</b> · {track.artist}
            </span>
          </li>
        ))}
      </ol>
      <p className="text-xs text-white/70">
        {boule.updatedBefore}
        <span className="font-mono text-[10px]">{boule.updatedDate}</span>
        {boule.updatedAfter}
      </p>
      <button type="button" onClick={onLightsOn} className="btn mt-1 border-white bg-white text-w-ink">
        {boule.lightsOn}
      </button>
    </div>
  );
}

/* ───────── Vidéoprojecteur : un film à la fois ───────── */

export function ProjecteurWindow() {
  const [index, setIndex] = useState(0);
  const total = projecteur.films.length;

  return (
    <div className="flex flex-col items-center gap-0">
      {/* L'écran, éclairé par le faisceau */}
      <div className="w-full rounded-lg bg-[#f8f6f0] p-1 shadow-[0_0_0_6px_#2b2b2d]">
        <div
          aria-live="polite"
          className="projector-light grid aspect-[16/10] place-items-center rounded px-4 text-center"
        >
          <div>
            <p className="font-mono text-[10px] uppercase text-w-muted">
              {projecteur.label} · {index + 1} / {total}
            </p>
            <p className="mt-1 text-2xl font-bold leading-tight">{projecteur.films[index]}</p>
          </div>
        </div>
      </div>
      {/* Le faisceau qui part du projecteur */}
      <div aria-hidden="true" className="beam h-14 w-full" />
      <div className="flex w-full items-center justify-between gap-2 rounded-xl bg-[#2b2b2d] p-2 text-white">
        <button
          type="button"
          aria-label="Film précédent"
          onClick={() => setIndex((index - 1 + total) % total)}
          className="grid size-11 place-items-center rounded-full border-[1.5px] border-white/60 hover:bg-white/15"
        >
          <span aria-hidden="true">◀</span>
        </button>
        <div aria-hidden="true" className="flex flex-wrap justify-center gap-1">
          {projecteur.films.map((film, i) => (
            <span key={film} className={`size-1.5 rounded-full ${i === index ? "bg-white" : "bg-white/30"}`} />
          ))}
        </div>
        <button
          type="button"
          aria-label="Film suivant"
          onClick={() => setIndex((index + 1) % total)}
          className="grid size-11 place-items-center rounded-full border-[1.5px] border-white/60 hover:bg-white/15"
        >
          <span aria-hidden="true">▶</span>
        </button>
      </div>
    </div>
  );
}

/* ───────── Valise : un onglet par voyage ───────── */

export function ValiseWindow() {
  const [index, setIndex] = useState(0);
  const tab = valise.tabs[index];

  return (
    <div className="suitcase flex flex-col gap-3 rounded-2xl p-3">
      <div role="tablist" aria-label="Voyages" className="flex flex-wrap gap-1.5">
        {valise.tabs.map((item, i) => (
          <button
            key={item.name}
            type="button"
            role="tab"
            id={`voyage-${i}`}
            aria-selected={i === index}
            aria-controls="voyage-panneau"
            tabIndex={i === index ? 0 : -1}
            onClick={() => setIndex(i)}
            onKeyDown={(event) => {
              const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
              if (!step) return;
              const next = (index + step + valise.tabs.length) % valise.tabs.length;
              setIndex(next);
              document.getElementById(`voyage-${next}`)?.focus();
            }}
            className={`min-h-11 rounded-full border-[1.5px] px-3.5 text-sm font-semibold ${
              i === index ? "border-w-ink bg-w-ink text-white" : "border-w-ink/40 bg-white/80 text-w-ink"
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div id="voyage-panneau" role="tabpanel" aria-labelledby={`voyage-${index}`} className="flex flex-col gap-2">
        {/* Les photos, comme des polaroïds glissés dans la valise */}
        <div className="studio-ph grid aspect-[4/3] -rotate-1 place-items-center border-[6px] border-b-[18px] border-white text-center shadow-md">
          <p className="font-mono text-[10px] text-w-muted">
            {tab.name} · {tab.photos}
          </p>
        </div>
        {tab.text && <p className="rounded-lg bg-white/90 p-2.5 text-sm">{tab.text}</p>}
      </div>
    </div>
  );
}

/* ───────── Table du salon : les objets parlent d'eux-mêmes ───────── */

export function TableWindow() {
  const [kilometre, sapiens] = table.books;
  return (
    <div className="table-wood grid grid-cols-2 gap-x-3 gap-y-4 rounded-2xl p-4">
      {/* Rummikub */}
      <div className="table-item -rotate-3 self-start rounded-lg bg-[#f1e7d2] p-2 shadow-md">
        <div aria-hidden="true" className="flex gap-1">
          {["#c8372d", "#266d9d", "#1d1d1f", "#d9a441"].map((color, i) => (
            <span
              key={color}
              className="grid h-8 w-6 place-items-center rounded-sm bg-[#fffaf0] text-sm font-bold shadow-sm"
              style={{ color }}
            >
              {i + 7}
            </span>
          ))}
        </div>
        <p className="mt-1 text-xs font-bold">{table.rummikub}</p>
      </div>

      {/* Le téléphone posé, avec le message de mamie */}
      <div className="table-item row-span-2 rotate-2 justify-self-end rounded-[22px] bg-[#1d1d1f] p-1.5 shadow-lg">
        <div className="flex w-36 flex-col gap-2 rounded-[17px] bg-gradient-to-b from-[#3a4b6b] to-[#6d5a8a] p-2 pb-8">
          <p aria-hidden="true" className="text-center text-xs font-semibold text-white">
            12:04
          </p>
          <div className="rounded-xl bg-white/90 p-2">
            <p className="font-mono text-[9px] uppercase text-w-muted">{table.phone.from}</p>
            <p className="text-[12px] leading-snug">{table.phone.message}</p>
          </div>
        </div>
      </div>

      {/* Les deux livres */}
      <div className="table-item rotate-[4deg] self-start rounded-sm bg-[#e8d9b0] px-3 py-2.5 shadow-md">
        <p className="text-sm font-bold italic leading-tight">{kilometre.title}</p>
        <p className="text-[11px]">{kilometre.author}</p>
        <span className="mt-1 inline-block rounded bg-w-ink px-1.5 py-0.5 font-mono text-[9px] uppercase text-white">
          {kilometre.note}
        </span>
      </div>
      <div className="table-item relative -rotate-2 rounded-sm bg-[#2f4858] px-3 py-2.5 text-white shadow-md">
        <span aria-hidden="true" className="absolute -top-3 right-4 h-6 w-2.5 bg-[#c8372d]" />
        <p className="text-sm font-bold italic leading-tight">{sapiens.title}</p>
        <p className="text-[11px] text-white/80">{sapiens.author}</p>
      </div>

      {/* Le reste de la table : des objets dessinés plus tard, sans texte */}
      <ul className="col-span-2 flex flex-wrap justify-center gap-2">
        {table.others.map((item, i) => (
          <li
            key={item}
            className={`table-item studio-ph rounded-lg border border-dashed border-w-ink/30 px-2.5 py-2 font-mono text-[10px] text-w-muted ${
              ["rotate-2", "-rotate-3", "rotate-1", "-rotate-2"][i % 4]
            }`}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
