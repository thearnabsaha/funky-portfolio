"use client";

import Link from "next/link";
import type { PointerEvent } from "react";
import type { Certificate } from "@/types/content";
import { motion } from "@/config/motion";
import { medalColors } from "@/config/theme";
import { issuerLogos, type LogoArt } from "@/config/issuerLogos";
import s from "./Certificates.module.css";

/** an issuer's mark in its own colours: filled shapes, and lines for the parts drawn as outlines */
function Logo({ art }: { art: LogoArt }) {
  const [, , vw, vh] = art.viewBox.split(" ").map(Number);
  const h = art.size ?? 1.3;
  return (
    <svg
      viewBox={art.viewBox}
      aria-hidden="true"
      focusable="false"
      style={{ height: `${h}em`, width: `${(h * vw) / vh}em` }}
    >
      {/* a fixed list (a shape can repeat, e.g. a fill and its outline), so the index is the key */}
      {art.parts.map((p, i) => (
        <path
          key={i}
          d={p.d}
          fill={p.fill ?? "none"}
          fillRule="evenodd"
          stroke={p.stroke}
          strokeWidth={p.width}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

const RIBBON = { ai: "var(--blue)", ops: "var(--pink)", be: "var(--blue)" };

/** The certificate as a finisher medal on its ribbon, the exam code struck on the face. */
function Medal({ cert: c }: { cert: Certificate }) {
  const [face, edge] = medalColors[c.medal];
  const lines = c.art.split("\n");
  const size = Math.min(25, 92 / (Math.max(...lines.map((l) => l.length)) * 0.82));
  const ink = { stroke: "var(--ink)", strokeWidth: 3, strokeLinejoin: "round" } as const;
  return (
    <svg className={s.medal} viewBox="0 0 160 160">
      {/* the straps run up past the card's window, which clips them */}
      {[1, -1].map((side) => (
        <g key={side} transform={side < 0 ? "translate(160 0) scale(-1 1)" : undefined}>
          <path d="M-8 -100H28L94 44L72 54Z" fill={RIBBON[c.type]} {...ink} />
          <path d="M5 -100H15L86 48L80 50Z" fill="var(--white)" />
        </g>
      ))}
      <rect x="66" y="36" width="28" height="13" rx="5" fill={edge} {...ink} />
      <circle cx="80" cy="102" r="56" fill={edge} {...ink} />
      <circle cx="80" cy="102" r="48" fill={face} stroke="var(--ink)" strokeWidth="2" />
      {/* laurel around the lower half */}
      {[1, -1].map((side) =>
        [124, 145, 166].map((a) => (
          <ellipse
            key={`${side}${a}`}
            cx="80"
            cy="62"
            rx="3.6"
            ry="7.4"
            fill={edge}
            transform={`rotate(${side * a} 80 102) rotate(${side * 62} 80 62)`}
          />
        )),
      )}
      <path d="M62 72A36 36 0 0 1 92 64" stroke="var(--white)" strokeWidth="4" strokeLinecap="round" fill="none" />
      <g fontFamily="var(--font-display)" fontSize={size} textAnchor="middle" fill="var(--ink)">
        {lines.map((l, i) => (
          <text key={l} x="80" y={102 + size * 0.36 + (i - (lines.length - 1) / 2) * size * 1.02}>
            {l}
          </text>
        ))}
      </g>
    </svg>
  );
}

/** Holo trading card that tilts toward the pointer. Writes CSS vars directly: no re-render per move. */
export default function Card({ cert: c, number }: { cert: Certificate; number: string }) {
  const onMove = (e: PointerEvent<HTMLElement>) => {
    // tilt follows a mouse only; on touch the finger is swiping the bib
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = e.currentTarget,
      r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width,
      py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(px - 0.5) * 18}deg`);
    el.style.setProperty("--rx", `${(0.5 - py) * 14}deg`);
    el.style.setProperty("--mx", `${px * 100}%`);
  };
  // touch screens have no hover tilt: a touch replays the entry foil sweep on this card instead (it never blocks
  // the scroll, the finger is free to keep swiping)
  const onTouch = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = e.currentTarget as HTMLElement & { _shine?: number };
    clearTimeout(el._shine);
    delete el.dataset.shine;
    void el.offsetWidth; // restart the sweep if it's mid-play
    el.dataset.shine = "";
    el._shine = window.setTimeout(() => delete el.dataset.shine, motion.holo.duration);
  };
  const onLeave = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };
  return (
    <Link
      href={"/certs/" + c.slug + "/"}
      aria-label={(c.full ?? c.name) + ": read the story and verify the credential"}
      className={s.card}
      data-type={c.type}
      data-rare={c.rare ? "" : undefined}
      onPointerDown={onTouch}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div className={s.in}>
        <header className={s.top}>
          <h3 title={c.full ?? c.name}>{c.name}</h3>
          <span>{c.hours ?? c.type.toUpperCase()}</span>
        </header>
        <div className={s.art} aria-hidden="true">
          <Medal cert={c} />
          {c.full && <small>{c.full.replace(/^(AWS Certified |Microsoft Certified: )/, "")}</small>}
        </div>
        <p className={s.move}>
          <b>{c.move}</b>
          {c.desc}
        </p>
        <footer className={s.foot}>
          <span className={s.meta}>
            <span className={s.issuer}>
              {c.logo && <Logo art={issuerLogos[c.logo]} />}
              {c.issuer}
            </span>
            <span>{c.date}</span>
          </span>
          <span>{number}</span>
        </footer>
      </div>
    </Link>
  );
}
