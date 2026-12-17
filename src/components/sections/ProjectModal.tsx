"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useEffectEvent, useId, useRef } from "react";
import type { KeyboardEvent, MouseEvent } from "react";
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
  const router = useRouter();
  /** true while the history entry this modal pushed is still the current one */
  const pushed = useRef(false);
  /** the pending "remove our history entry" from the last cleanup */
  const unpush = useRef(0);
  const closeFromBack = useEffectEvent(onClose);

  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    document.documentElement.setAttribute("data-modal", "");
    d.querySelector<HTMLElement>("[data-close]")?.focus({ preventScroll: true });
    // The Back button closes the modal instead of leaving the page: the modal owns one history entry (same URL; the
    // router's own state is copied so it doesn't treat the entry as foreign and reload).
    // React's dev-only double mount runs the cleanup and then this again: keep the entry instead of going back.
    window.clearTimeout(unpush.current);
    if (!pushed.current) window.history.pushState({ ...window.history.state, modal: true }, "");
    pushed.current = true;
    const onPop = () => {
      pushed.current = false;
      closeFromBack();
    };
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      d.close();
      document.documentElement.removeAttribute("data-modal");
      // closed with ✕, Esc or the backdrop: remove our entry again so Back goes where it did before
      // (on the next tick, so a remount can cancel it)
      unpush.current = window.setTimeout(() => {
        if (!pushed.current) return;
        pushed.current = false;
        window.history.back();
      });
    };
  }, []);

  /** a link to another page of this site: drop the modal's history entry first, so Back later lands on the home page once */
  const goTo = (href: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (!pushed.current || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    window.addEventListener("popstate", () => router.push(href), { once: true });
    window.history.back();
  };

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
          ✕ <span>{labels.bibClose}</span>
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

        {p.quote && (
          <blockquote className={s.quote}>
            <p>{p.quote.text}</p>
            {p.quote.note && <small>{p.quote.note}</small>}
          </blockquote>
        )}

        {p.highlights && p.highlights.length > 0 && (
          <section>
            <h4>{labels.storyInShort}</h4>
            <ol className={s.beats}>
              {p.highlights.map((h) => (
                <li key={h.label}>
                  <b>{h.label}</b>
                  {h.text}
                </li>
              ))}
            </ol>
          </section>
        )}

        <dl className={s.story}>
          <dt>{labels.bibResult[0]}</dt>
          <dd>{p.problem}</dd>
          <dt>{labels.bibResult[1]}</dt>
          <dd>{p.built}</dd>
          <dt>{labels.bibResult[2]}</dt>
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
            {labels.bibLinks.live} ↗
          </a>
        )}
        {p.demo && (
          <a href={p.demo} target="_blank" rel="noopener">
            {labels.bibLinks.demo} ↗
          </a>
        )}
        {p.repo ? (
          <a href={p.repo} target="_blank" rel="noopener">
            {labels.bibLinks.repo} ↗
          </a>
        ) : p.pageLabel ? null : (
          <span className={s.private}>{p.privateNote ?? labels.privateRepo}</span>
        )}
        {p.page && (
          <Link className={s.case} href={p.page} onClick={goTo(p.page)} data-primary={p.pageLabel ? "" : undefined}>
            {p.pageLabel ?? labels.readCase} →
          </Link>
        )}
        {!p.repo && p.pageLabel && <span className={s.note}>{p.privateNote ?? labels.privateRepo}</span>}
      </footer>
    </dialog>,
    document.body,
  );
}
