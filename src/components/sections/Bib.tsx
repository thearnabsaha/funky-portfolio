"use client";

import { useId, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { Project, ThemeColor } from "@/types/content";
import { labels } from "@/config/sections";
import BibArt from "./BibArt";
import ProjectModal from "./ProjectModal";
import s from "./Projects.module.css";

const kebab = (c: ThemeColor) => `var(--${c.replace(/[A-Z0-9]+/g, (m) => "-" + m.toLowerCase())})`;

/** A safety pin through the bib's corner hole. */
function Pin({ className }: { className?: string }) {
  return (
    <svg className={`${s.pin} ${className ?? ""}`} viewBox="0 0 46 18" aria-hidden="true">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 5H38Q43 5 43 9T38 13H9" stroke="var(--ink)" strokeWidth="5.5" />
        <path d="M10 5H38Q43 5 43 9T38 13H9" stroke="#D9DCE2" strokeWidth="2.4" />
      </g>
      <path
        d="M3 4Q3 2 6 2H12Q15 2 15 5V13Q15 16 12 16H6Q3 16 3 14Z"
        fill="#AEB3BD"
        stroke="var(--ink)"
        strokeWidth="2"
      />
    </svg>
  );
}

/**
 * A project as a race bib: number, title, illustration and a tear-off strip, pinned up by its corners. Clicking or
 * tapping it opens the project's details in a popup card (ProjectModal). Projects sizes each title to fit its bib.
 */
export default function Bib({
  project: p,
  number,
  lines,
  titleSize,
}: {
  project: Project;
  number: string;
  lines: string[];
  titleSize: number;
}) {
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const hint = useId();

  const paint = {
    "--bib-bg": kebab(p.colors.bg),
    "--bib-title": kebab(p.colors.title),
    "--bib-shadow": kebab(p.colors.shadow),
    "--bib-band": kebab(p.colors.band),
    "--bib-band-text": kebab(p.colors.bandText),
  } as CSSProperties;

  const close = () => {
    setOpen(false);
    // hand focus back to the bib that was opened
    requestAnimationFrame(() => btnRef.current?.focus({ preventScroll: true }));
  };

  return (
    <article className={s.bib}>
      <h3 className="sr-only">
        {p.name}: {p.tag}. {p.problem} {p.built} {p.result.value} {p.result.unit}.
      </h3>
      <button
        ref={btnRef}
        type="button"
        className={s.open}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-describedby={hint}
      >
        {/* the button is named by the front it shows (so voice control matches the screen); this is the hint */}
        <span id={hint} className="sr-only">
          {labels.flipHint}
        </span>
        <span className={s.inner} style={paint}>
          <span className={s.sheet}>
            <span className={s.event}>{p.category}</span>
            <span className={s.middle}>
              <span className={s.number} aria-hidden="true">
                {number}
              </span>
              {p.live && <span className={s.live}>LIVE</span>}
              <BibArt art={p.art} className={s.art} />
            </span>
            <span className={s.title} style={{ fontSize: titleSize }}>
              {lines.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </span>
            <span className={s.strip}>{p.tag}</span>
          </span>
          <Pin className={s.pinLeft} />
          <Pin className={s.pinRight} />
        </span>
      </button>
      {open && <ProjectModal project={p} onClose={close} />}
    </article>
  );
}
