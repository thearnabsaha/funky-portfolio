"use client";

import { useEffect, useId, useRef } from "react";
import type { KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import type { Project } from "@/types/content";
import { labels } from "@/config/sections";
import s from "./ProjectModal.module.css";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * A project's details in a rectangular popup card: a native modal <dialog> (portalled to <body>), so Esc closes it
 * and the page behind is inert. Also: a click on the backdrop closes it, Tab stays inside the card, the page scroll
 * is locked (html[data-modal]) and the card scrolls inside itself on phones.
 */
export default function ProjectModal({ project: p, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    document.documentElement.setAttribute("data-modal", "");
    d.querySelector<HTMLElement>("[data-close]")?.focus({ preventScroll: true });
    return () => {
      d.close();
      document.documentElement.removeAttribute("data-modal");
    };
  }, []);

  const trap = (e: KeyboardEvent) => {
    if (e.key !== "Tab") return;
    const f = [...ref.current!.querySelectorAll<HTMLElement>(FOCUSABLE)];
    const first = f[0],
      last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return createPortal(
    <dialog
      ref={ref}
      className={s.modal}
      aria-labelledby={titleId}
      data-lenis-prevent=""
      onKeyDown={trap}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <header className={s.head}>
        <div>
          <span className={s.cat}>
            {p.category} · {p.meta}
          </span>
          <h3 id={titleId}>{p.name}</h3>
        </div>
        <button type="button" data-close="" className={s.close} onClick={onClose}>
          ✕ <span>{labels.deckClose}</span>
        </button>
      </header>

      <div className={s.body} data-lenis-prevent="">
        <p className={s.tag}>{p.tag}</p>
        {p.summary && <p className={s.summary}>{p.summary}</p>}

        {p.why && (
          <section className={s.why}>
            <h4>{labels.whyINeededIt}</h4>
            <p>{p.why}</p>
          </section>
        )}

        <dl className={s.story}>
          <dt>{labels.deckResult[0]}</dt>
          <dd>{p.problem}</dd>
          <dt>{labels.deckResult[1]}</dt>
          <dd>{p.built}</dd>
          <dt>{labels.deckResult[2]}</dt>
          <dd>
            <b className={s.num}>{p.result.value}</b>
            {p.result.unit}
          </dd>
        </dl>

        {p.features && p.features.length > 0 && (
          <section>
            <h4>{labels.keyFeatures}</h4>
            <ul className={s.features}>
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </section>
        )}

        <section>
          <h4>{labels.stack}</h4>
          <ul className={s.chips}>
            {p.stack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>
      </div>

      <footer className={s.foot}>
        {p.live && (
          <a href={p.live} target="_blank" rel="noopener" data-primary="">
            {labels.deckLinks.live} ↗
          </a>
        )}
        {p.demo && (
          <a href={p.demo} target="_blank" rel="noopener">
            {labels.deckLinks.demo} ↗
          </a>
        )}
        {p.repo ? (
          <a href={p.repo} target="_blank" rel="noopener">
            {labels.deckLinks.repo} ↗
          </a>
        ) : (
          <span className={s.private}>{p.privateNote ?? labels.privateRepo}</span>
        )}
        {p.page && (
          <a className={s.case} href={p.page}>
            {labels.readCase} →
          </a>
        )}
      </footer>
    </dialog>,
    document.body,
  );
}
