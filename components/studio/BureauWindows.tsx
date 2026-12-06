"use client";

import { useState, type KeyboardEvent } from "react";
import Image from "next/image";
import {
  appareilPhoto,
  casier,
  contact,
  cv,
  diplomes,
  imprimante,
  liege,
  manuscrit,
  ordinateur,
} from "@/content/studio";

/**
 * Le contenu des fenêtres du bureau (et de la machine à écrire), d'après docs/popups/.
 * Chaque fenêtre met en scène son objet : écrans, viseur, papier, casier, post-it…
 */

/* ───────── Ordinateur portable ───────── */

export function OrdinateurWindow() {
  const [tab, setTab] = useState<"missions" | "recommendations">("missions");
  const [index, setIndex] = useState(0);
  const total = ordinateur.recommendations.length;
  const recommendation = ordinateur.recommendations[index];
  const tabs = [
    { id: "missions", label: ordinateur.tabs.missions },
    { id: "recommendations", label: ordinateur.tabs.recommendations },
  ] as const;

  /* Flèches gauche / droite pour passer d'un onglet à l'autre au clavier */
  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const nextTab = tab === "missions" ? "recommendations" : "missions";
    setTab(nextTab);
    document.getElementById(`onglet-${nextTab}`)?.focus();
  }

  return (
    <div className="flex flex-col items-center">
      {/* L'écran du portable */}
      <div className="flex w-full flex-col rounded-[14px_14px_4px_4px] bg-[#2b2b2d] p-2">
        <div role="tablist" aria-label="Ordinateur portable" className="flex gap-1">
          {tabs.map((item) => {
            const selected = tab === item.id;
            return (
              <button
                key={item.id}
                id={`onglet-${item.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`panneau-${item.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setTab(item.id)}
                onKeyDown={handleTabKey}
                className={`min-h-11 flex-1 rounded-t-lg text-xs font-semibold ${
                  selected ? "bg-[#f6f4ee] text-w-ink" : "bg-[#4a4a4d] text-[#ddd] hover:bg-[#5a5a5e]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div
          id={`panneau-${tab}`}
          role="tabpanel"
          aria-labelledby={`onglet-${tab}`}
          className="flex flex-col gap-2.5 rounded-b-[5px] bg-[#f6f4ee] px-3 py-3.5"
        >
          {tab === "missions" ? (
            <>
              {ordinateur.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-[13px] leading-relaxed">
                  {paragraph}
                </p>
              ))}
              <dl className="flex items-end gap-5">
                {ordinateur.figures.map((figure) => (
                  <div key={figure.value} className="flex flex-col-reverse">
                    <dt className="mt-0.5 text-[11px] text-[#555]">{figure.label}</dt>
                    <dd className="text-[32px] font-bold leading-none">{figure.value}</dd>
                  </div>
                ))}
              </dl>
              <ul className="flex flex-wrap gap-1.5">
                {ordinateur.tags.map((tag) => (
                  <li key={tag} className="chip">
                    {tag}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[10px] uppercase text-w-muted">
                  {ordinateur.recommendationsLabel} {index + 1} / {total}
                </p>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    aria-label="Recommandation précédente"
                    onClick={() => setIndex((index - 1 + total) % total)}
                    className="round-btn"
                  >
                    <span aria-hidden="true">‹</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Recommandation suivante"
                    onClick={() => setIndex((index + 1) % total)}
                    className="round-btn"
                  >
                    <span aria-hidden="true">›</span>
                  </button>
                </div>
              </div>
              <figure aria-live="polite" className="flex min-h-28 flex-col gap-2">
                <blockquote className="text-[15px] leading-normal">« {recommendation.quote} »</blockquote>
                <figcaption className="text-xs text-[#555]">{recommendation.author}</figcaption>
              </figure>
            </>
          )}
        </div>
      </div>

      {/* La base du portable, avec son encoche */}
      <div aria-hidden="true" className="relative h-3.5 w-[108%] rounded-b-[14px] bg-[#3a3a3d]">
        <span className="absolute left-1/2 top-0 h-[5px] w-[60px] -translate-x-1/2 rounded-b-md bg-[#555]" />
      </div>
    </div>
  );
}

/* ───────── Appareil photo sur trépied ───────── */

export function AppareilPhotoWindow() {
  const [index, setIndex] = useState(0);
  const video = appareilPhoto.videos[index];

  return (
    <div className="flex flex-col items-center">
      <div className="w-full rounded-2xl bg-[#2b2b2d] p-2.5">
        {/* Le viseur */}
        <div
          aria-live="polite"
          className="relative grid aspect-video place-items-center overflow-hidden rounded-lg bg-[#111] px-4 text-center text-white"
        >
          <span aria-hidden="true" className="absolute left-3 top-2 font-mono text-[11px]">
            <span className="rec-dot text-[#e5484d]">●</span> REC
          </span>
          <span aria-hidden="true" className="absolute right-3 top-2 font-mono text-[11px]">
            00:00:00
          </span>
          <span aria-hidden="true" className="pointer-events-none absolute inset-4 rounded border border-white/25" />
          <div className="flex flex-col items-center gap-1.5">
            <p className="text-sm font-semibold">{video.full}</p>
            {video.url ? (
              <a
                href={video.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center rounded-full bg-white px-4 text-sm font-semibold text-w-ink"
              >
                ▶ Voir la vidéo<span className="sr-only"> (nouvel onglet)</span>
              </a>
            ) : (
              <p className="font-mono text-[11px] text-white/70">{video.missing}</p>
            )}
          </div>
        </div>

        {/* Les boutons de l'appareil photo changent de vidéo */}
        <div className="mt-2.5 flex gap-1.5" role="group" aria-label="Choisir une vidéo">
          {appareilPhoto.videos.map((item, i) => (
            <button
              key={item.label}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={`min-h-11 flex-1 rounded-lg border-[1.5px] px-1 text-[12px] font-semibold ${
                i === index ? "border-white bg-white text-w-ink" : "border-white/40 text-white hover:border-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Le trépied */}
      <div aria-hidden="true" className="h-6 w-2 bg-[#2b2b2d]" />
      <div aria-hidden="true" className="h-1.5 w-32 rounded-full bg-[#2b2b2d]" />
    </div>
  );
}

/* ───────── Manuscrit et lampe ───────── */

export function ManuscritWindow() {
  return (
    <div className="lamp-glow rounded-2xl p-1.5">
      <div className="flex flex-col gap-3 rounded-xl bg-[#fbf7ec] p-4 shadow-[0_2px_10px_rgba(0,0,0,0.08)]">
        <p className="text-sm leading-relaxed">
          {manuscrit.intro} <b>{manuscrit.introBold}</b>
        </p>

        <div className="rounded-lg border-l-4 border-[#d9a441] bg-white/70 px-3 py-2">
          <p className="font-mono text-[10px] uppercase text-w-muted">{manuscrit.subjectLabel}</p>
          <p className="mt-0.5 font-semibold leading-snug">{manuscrit.subject}</p>
        </div>

        <h3 className="font-mono text-[10px] uppercase text-w-muted">{manuscrit.answersLabel}</h3>
        <ol className="flex flex-col gap-2.5">
          {manuscrit.answers.map((answer, i) => (
            <li key={answer.title} className="flex gap-2.5">
              <span
                aria-hidden="true"
                className="grid size-7 shrink-0 place-items-center rounded-full bg-w-ink text-xs font-bold text-white"
              >
                {i + 1}
              </span>
              <p className="text-sm leading-snug">
                <b>{answer.title}</b> : {answer.detail}
              </p>
            </li>
          ))}
        </ol>

        <p className="border-t border-dashed border-w-line pt-2.5 text-xs text-w-muted">{manuscrit.bottomLine}</p>
      </div>
    </div>
  );
}

/* ───────── Casier connecté (Keeply'on) ───────── */

export function CasierWindow() {
  const [index, setIndex] = useState(0);
  const total = casier.slides.length;
  const slide = casier.slides[index];

  return (
    <div className="keeply flex flex-col gap-3">
      <p className="text-sm leading-relaxed">
        <b>{casier.name}</b>
        {casier.intro}
      </p>

      {/* Le casier ouvert : la porte est rabattue à gauche, le pitch défile à l'intérieur */}
      <div className="relative ml-4 rounded-xl bg-[#273e4d] p-2.5 text-white">
        <div aria-hidden="true" className="locker-door absolute -left-4 top-1 bottom-1 w-4 rounded-l-md bg-[#266d9d]" />
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase">
          <span>{casier.lockerLabel}</span>
          <span>
            {index + 1} / {total}
          </span>
        </div>
        <Image
          src={slide.src}
          alt={`Diapo du pitch Keeply'on, ${slide.kind} : ${slide.caption}`}
          width={800}
          height={450}
          sizes="(min-width: 600px) 520px, 90vw"
          className="aspect-video w-full rounded-md bg-white object-cover"
        />
        <div className="mt-2 flex items-center gap-2">
          <button
            type="button"
            aria-label="Diapo précédente"
            onClick={() => setIndex((index - 1 + total) % total)}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-[#f7a715] text-lg font-bold text-[#273e4d]"
          >
            <span aria-hidden="true">‹</span>
          </button>
          <p aria-live="polite" className="min-h-[3lh] flex-1 text-center text-[13px] leading-snug">
            {slide.caption}
          </p>
          <button
            type="button"
            aria-label="Diapo suivante"
            onClick={() => setIndex((index + 1) % total)}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-[#f7a715] text-lg font-bold text-[#273e4d]"
          >
            <span aria-hidden="true">›</span>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-start gap-3">
        {/* Étiquette de linge accrochée au casier : mon rôle */}
        <div className="relative min-w-40 flex-1 -rotate-1 rounded-md border-[1.5px] border-[#273e4d] bg-[#fffaf0] py-2.5 pl-7 pr-3">
          <span aria-hidden="true" className="absolute left-2.5 top-3 size-2.5 rounded-full border-[1.5px] border-[#273e4d]" />
          <p className="font-mono text-[10px] uppercase text-[#266d9d]">{casier.roleLabel}</p>
          <p className="mt-0.5 text-[13px] leading-snug">
            {casier.role}
            <b>{casier.roleBold}</b>
          </p>
        </div>
        {/* Linge plié : ce que j'en retiens */}
        <div className="folded min-w-40 flex-1 rotate-1 rounded-md bg-[#266d9d] px-3 py-2.5 text-white">
          <p className="font-mono text-[10px] uppercase text-[#f7a715]">{casier.keptLabel}</p>
          <p className="mt-0.5 text-[13px] leading-snug">{casier.kept}</p>
        </div>
      </div>
    </div>
  );
}

/* ───────── Diplômes encadrés ───────── */

export function DiplomesWindow() {
  return (
    <div className="flex flex-col gap-4">
      <ol className="relative flex flex-col gap-4 border-l-2 border-w-ink/20 pl-5">
        {diplomes.items.map((item) => (
          <li key={item.title} className="relative">
            <span aria-hidden="true" className="absolute -left-[27px] top-1 size-3 rounded-full border-2 border-w-ink bg-[#d9a441]" />
            <p className="font-mono text-[11px] text-w-muted">
              {item.years}
              {item.school && ` · ${item.school}`}
            </p>
            <p className="font-bold leading-snug">{item.title}</p>
            {item.detail && <p className="text-sm text-w-muted">{item.detail}</p>}
          </li>
        ))}
      </ol>

      <div>
        <h3 className="font-mono text-[10px] uppercase text-w-muted">{diplomes.languagesLabel}</h3>
        <ul className="mt-1.5 flex flex-wrap gap-1.5">
          {diplomes.languages.map((language) => (
            <li key={language} className="chip">
              {language}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ───────── Tableau de liège ───────── */

const postItColors = ["#ffd6e0", "#cfe8ff", "#d6f5d6", "#ffe0c2", "#e6dcff", "#d4f1ee"];
const tilts = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "rotate-0", "-rotate-2"];

export function LiegeWindow() {
  return (
    <div className="cork flex flex-col gap-3 rounded-2xl p-3.5">
      <h3 className="sr-only">{liege.skillsLabel}</h3>
      <ul className="flex flex-wrap justify-center gap-2.5">
        {liege.skills.map((skill, i) => (
          <li
            key={skill}
            style={{ background: postItColors[i % postItColors.length] }}
            className={`grid min-h-16 w-[30%] min-w-24 place-items-center p-1.5 text-center text-[12px] font-semibold leading-tight hyphens-auto break-words shadow-[2px_3px_4px_rgba(0,0,0,0.25)] ${tilts[i % tilts.length]}`}
          >
            {skill}
          </li>
        ))}
        {liege.tools.map((tool, i) => (
          <li
            key={tool}
            className={`grid min-h-12 w-[26%] min-w-20 place-items-center bg-[#ffe66d] p-2 text-center text-[13px] font-bold shadow-[2px_3px_4px_rgba(0,0,0,0.25)] ${tilts[(i + 3) % tilts.length]}`}
          >
            {tool}
          </li>
        ))}
      </ul>

      {/* Une feuille épinglée : ce qui m'inspire */}
      <div className="relative mt-1 rotate-[0.5deg] bg-white p-3 shadow-[2px_3px_6px_rgba(0,0,0,0.25)]">
        <span aria-hidden="true" className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-[#c8372d] shadow" />
        <h3 className="font-mono text-[10px] uppercase text-w-muted">{liege.inspirationsLabel}</h3>
        <ul className="mt-1 flex flex-col">
          {liege.inspirations.map((item) => (
            <li key={item.label} className="border-b border-dashed border-w-line last:border-0">
              {item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-11 items-center justify-between gap-2 font-semibold underline-offset-2 hover:underline"
                >
                  {item.label}
                  <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (nouvel onglet)</span>
                </a>
              ) : (
                <p className="flex min-h-11 flex-wrap items-center justify-between gap-x-2 font-semibold">
                  {item.label}
                  <span className="font-mono text-[10px] font-normal text-w-muted">{liege.linkMissing}</span>
                </p>
              )}
            </li>
          ))}
        </ul>
        <h3 className="mt-2 font-mono text-[10px] uppercase text-w-muted">{liege.sitesLabel}</h3>
        <p className="mt-1 font-mono text-[10px] text-w-muted">{liege.sitesMissing}</p>
      </div>
    </div>
  );
}

/* ───────── Imprimante ───────── */

export function ImprimanteWindow() {
  return (
    <div className="flex flex-col items-center gap-3">
      {/* Le CV sort de l'imprimante */}
      <div className="w-full max-w-72">
        <div
          aria-hidden="true"
          className="studio-ph relative z-10 grid h-14 place-items-center rounded-xl font-mono text-[10px] uppercase text-w-muted"
        >
          Imprimante
        </div>
        <div className="-mt-3 h-56 overflow-hidden px-5">
          <Image
            src={cv.preview}
            alt="Aperçu du CV d'Alix Gruel"
            width={414}
            height={585}
            sizes="240px"
            className="print-out w-full border border-w-line bg-white shadow-md"
          />
        </div>
      </div>

      <p className="text-center">{imprimante.text}</p>
      <a href={cv.file} download className="btn btn-dark w-full max-w-72">
        {imprimante.button}
      </a>
      <p className="text-xs text-w-muted">{imprimante.updated}</p>
    </div>
  );
}

/* ───────── Machine à écrire : « Discutons ! » ───────── */

export function ContactWindow() {
  return (
    <div className="flex flex-col gap-3">
      {/* Une feuille glissée dans la machine à écrire */}
      <p className="rounded-lg border border-w-line bg-[#fbf7ec] p-4 font-mono text-sm leading-relaxed">
        {contact.text}
      </p>
      <a href={`mailto:${contact.email}`} className="btn btn-dark">
        {contact.emailButton}
      </a>
      <div className="flex gap-2">
        <a href={contact.linkedinUrl} target="_blank" rel="noreferrer" className="btn flex-1">
          {contact.linkedinLabel} <span aria-hidden="true">↗</span>
          <span className="sr-only"> (nouvel onglet)</span>
        </a>
        <a href={cv.file} download className="btn flex-1">
          {contact.cvLabel}
        </a>
      </div>
    </div>
  );
}
