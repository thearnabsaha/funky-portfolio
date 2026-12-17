import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/config/site";
import { checkpoints } from "@/config/sections";
import { Rich } from "@/lib/text";
import NameCopy from "./NameCopy";
import Skyline from "./Skyline";
import s from "./Hero.module.css";

/** Start line. The ride engine reads data-dock / data-reveal to choreograph the intro. */
export default function Hero() {
  const start = checkpoints[0];
  const { hero, name } = site;
  return (
    <section
      id={start.id}
      data-checkpoint={start.id}
      data-title={start.title}
      data-alias={start.alias}
      className={`wrap ${s.hero}`}
    >
      <div className={s.sky} aria-hidden="true">
        {Array.from({ length: 4 }, (_, i) => (
          <i key={i} />
        ))}
      </div>
      <header className={s.topbar}>
        <span>{name.full} / portfolio</span>
        <span className={s.pill}>
          <i aria-hidden="true" />
          {site.availability}
        </span>
      </header>

      <div className={s.stage}>
        <ul className={s.tags} aria-label="Focus areas">
          {hero.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <h1 className={s.name} data-reveal-root="">
          <span className={`sr-only ${s.srName}`}>{name.full}</span>
          <span className={s.first} aria-hidden="true">
            {[...name.first.toUpperCase()].map((c, i) => (
              <span key={i} className={s.ch} data-reveal="">
                {c}
              </span>
            ))}
            <span className={s.last} data-reveal="">
              {name.last.toUpperCase()}
            </span>
          </span>
        </h1>
        <NameCopy />
        <div className={s.ground}>
          <Skyline className={s.skyline} />
          <StartArch />
          <i className={s.startLine} aria-hidden="true" />
          <div className={s.dock} data-dock="" />
        </div>

        <div className={s.intro}>
          <div>
            <p className={s.sub}>
              <Rich text={hero.subheading} />
            </p>
            <span className={s.scribble} data-text={hero.scribble} aria-hidden="true" />
          </div>
          <div className={s.ctas}>
            {hero.ctas.map((c) => (
              <CtaLink key={c.href} href={c.href} primary={c.primary}>
                {c.label}
              </CtaLink>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** The inflatable start arch the runner brakes under. */
function StartArch() {
  return (
    <svg className={s.arch} viewBox="0 0 300 460" aria-hidden="true">
      <g stroke="var(--ink)" strokeWidth="3.5" strokeLinejoin="round">
        {[22, 248].map((x) => (
          <g key={x}>
            <path d={`M${x - 10} 460L${x - 4} 446H${x + 34}L${x + 40} 460Z`} fill="var(--ink)" />
            <rect x={x} y="84" width="30" height="364" fill="var(--pink)" />
            {[130, 196, 262, 328, 394].map((y) => (
              <path key={y} d={`M${x} ${y + 22}L${x + 30} ${y}V${y + 24}L${x} ${y + 46}Z`} fill="var(--white)" />
            ))}
          </g>
        ))}
        {/* flags on top */}
        <path d="M37 34V4M263 34V4" strokeLinecap="round" />
        <path d="M37 4L62 12L37 20Z" fill="var(--acid)" />
        <path d="M263 4L288 12L263 20Z" fill="var(--acid)" />
        <rect x="4" y="32" width="292" height="58" rx="9" fill="var(--acid)" />
      </g>
      {/* checkered strip under the sign */}
      <rect x="4" y="90" width="292" height="16" fill="var(--white)" stroke="var(--ink)" strokeWidth="3.5" />
      <path
        d={Array.from({ length: 18 }, (_, i) => `M${6 + i * 16} ${i % 2 ? 98 : 91.5}h16v6.5h-16Z`).join("")}
        fill="var(--ink)"
      />
      <text x="150" y="76" textAnchor="middle" fontFamily="var(--font-display)" fontSize="42" fill="var(--ink)">
        {checkpoints[0].title.toUpperCase()}
      </text>
    </svg>
  );
}

/** a page of this site is a client-side navigation (instant, and Back returns to the same spot); #anchors stay plain */
function CtaLink({ href, primary, children }: { href: string; primary?: boolean; children: ReactNode }) {
  const props = { className: "btn", "data-primary": primary ? "" : undefined, children };
  return href.startsWith("/") && !href.startsWith("/#") ? (
    <Link href={href} {...props} />
  ) : (
    <a href={href} {...props} />
  );
}
