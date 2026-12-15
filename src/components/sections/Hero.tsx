import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/config/site";
import { checkpoints } from "@/config/sections";
import { Rich } from "@/lib/text";
import NameCopy from "./NameCopy";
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

/** a page of this site is a client-side navigation (instant, and Back returns to the same spot); #anchors stay plain */
function CtaLink({ href, primary, children }: { href: string; primary?: boolean; children: ReactNode }) {
  const props = { className: "btn", "data-primary": primary ? "" : undefined, children };
  return href.startsWith("/") && !href.startsWith("/#") ? (
    <Link href={href} {...props} />
  ) : (
    <a href={href} {...props} />
  );
}
