"use client";

import { useId, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { Project, ThemeColor } from "@/types/content";
import { labels } from "@/config/sections";
import DeckArt from "./DeckArt";
import ProjectModal from "./ProjectModal";
import s from "./Projects.module.css";

const kebab = (c: ThemeColor) => `var(--${c.replace(/[A-Z0-9]+/g, (m) => "-" + m.toLowerCase())})`;

/**
 * A skateboard deck: cover art on the front (title, illustration, tag band). Clicking or tapping it opens the
 * project's details in a popup card (ProjectModal). Projects sizes each title to fit its deck.
 */
export default function Deck({
  project: p,
  lines,
  titleSize,
}: {
  project: Project;
  lines: string[];
  titleSize: number;
}) {
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const hint = useId();

  const paint = {
    "--deck-bg": kebab(p.colors.bg),
    "--deck-title": kebab(p.colors.title),
    "--deck-shadow": kebab(p.colors.shadow),
    "--deck-band": kebab(p.colors.band),
    "--deck-band-text": kebab(p.colors.bandText),
    "--bolt": kebab(p.colors.bolt ?? "ink"),
  } as CSSProperties;

  const close = () => {
    setOpen(false);
    // hand focus back to the deck that was opened
    requestAnimationFrame(() => btnRef.current?.focus({ preventScroll: true }));
  };

  return (
    <article className={s.deck}>
      <h3 className="sr-only">
        {p.name}: {p.tag}. {p.problem} {p.built} {p.result.value} {p.result.unit}.
      </h3>
      <button
        ref={btnRef}
        type="button"
        className={s.flip}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-describedby={hint}
      >
        {/* the button is named by the front it shows (so voice control matches the screen); this is the hint */}
        <span id={hint} className="sr-only">
          {labels.flipHint}
        </span>
        <span className={s.inner}>
          <span className={`${s.face} ${s.front}`} style={paint}>
            <span className={`${s.bolts} ${s.top}`} />
            <span className={s.title} style={{ fontSize: titleSize }}>
              {lines.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </span>
            <DeckArt art={p.art} className={s.art} />
            {p.live && <span className={s.live}>LIVE</span>}
            <span className={s.band}>
              <span className={s.tag}>{p.tag}</span>
            </span>
            <span className={`${s.bolts} ${s.bottom}`} />
          </span>
        </span>
      </button>
      {open && <ProjectModal project={p} onClose={close} />}
    </article>
  );
}
