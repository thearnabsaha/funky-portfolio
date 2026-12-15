import type { Metadata } from "next";
import Link from "next/link";
import { awt, story } from "@/config/content/story";
import { caseStudies } from "@/config/content/work";
import { site } from "@/config/site";
import { labels } from "@/config/sections";
import BackLink from "./BackLink";
import s from "./Work.module.css";

/** **bold** in config text */
const rich = (t: string) => t.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part));

/** The AWT case study: same layout as the other /work pages, but no live link or repo, and the story in full. */
export function AwtPage() {
  const last = caseStudies[caseStudies.length - 1];
  return (
    <main id="main" className={s.page}>
      <div className="wrap">
        <div className={s.top}>
          <BackLink className={s.back} href="/#projects">
            ← Back to projects
          </BackLink>
          <span className={s.count}>Internal project</span>
        </div>

        <header className={s.head}>
          <div className={s.row}>
            <h1>{awt.name}</h1>
            <span className={s.sticker}>{awt.kind}</span>
          </div>
          <p className={s.tagline}>{awt.tagline}</p>
          <p className={s.summary}>{awt.summary}</p>
          <div className={s.links}>
            <span className={s.badge}>Internal PwC project, no public link</span>
          </div>
        </header>

        <blockquote className={s.pull}>
          <p>{story.quote.text}</p>
          <small>{story.quote.note}</small>
        </blockquote>

        <div className={s.grid}>
          <section className={[s.card, s.wide].join(" ")}>
            <h2>The story</h2>
            <ol className={s.beats}>
              {story.chapters.map((c, i) => (
                <li key={c.label} data-n={String(i + 1).padStart(2, "0")} data-lesson={"tone" in c ? "" : undefined}>
                  <h3>{c.label}</h3>
                  {c.text.map((p) => (
                    <p key={p}>{rich(p)}</p>
                  ))}
                </li>
              ))}
            </ol>
          </section>
          <section className={s.card}>
            <h2>What it does</h2>
            <ul>
              {awt.does.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
          <section className={s.card}>
            <h2>{labels.stack}</h2>
            <ul className={s.chips}>
              {story.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
          <section className={[s.card, s.wide, s.why].join(" ")}>
            <h2>What I learned</h2>
            <ul>
              {awt.learned.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
        </div>

        <nav className={s.next} aria-label="More case studies">
          <Link href={"/work/" + last.slug + "/"}>
            <small>← Previous</small>
            {last.name}
          </Link>
        </nav>
      </div>
    </main>
  );
}

export const awtMeta: Metadata = {
  title: "AWT case study | " + site.name.full,
  description: awt.tagline + " " + awt.summary,
  alternates: { canonical: "/work/" + awt.slug + "/" },
};
