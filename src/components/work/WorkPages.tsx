import type { Metadata } from "next";
import Link from "next/link";
import BibArt from "@/components/sections/BibArt";
import { projects } from "@/config/content/projects";
import { awt } from "@/config/content/story";
import BackLink from "./BackLink";
import { caseStudies, type CaseStudy } from "@/config/content/work";
import { site } from "@/config/site";
import { labels } from "@/config/sections";
import s from "./Work.module.css";

const num = (i: number) => String(i + 1).padStart(2, "0") + " / " + String(caseStudies.length).padStart(2, "0");

const awtBib = projects.find((p) => p.page === "/work/" + awt.slug + "/")!;
const items = [
  ...caseStudies.map((c, i) => ({ ...c, count: num(i) + " · " + c.kind, art: c.bib.art, bg: c.bib.colors.bg })),
  { ...awt, count: awt.kind, art: awtBib.art, bg: awtBib.colors.bg },
];

export function WorkIndex() {
  return (
    <main id="main" className={s.page}>
      <div className="wrap">
        <div className={s.top}>
          <Link className={s.back} href="/">
            ← Home
          </Link>
          <span className={s.count}>Featured work</span>
        </div>
        <header className={s.head}>
          <div className={s.row}>
            <h1>My work</h1>
            <span className={s.sticker}>the best four</span>
          </div>
          <p className={s.summary}>
            Four apps I built and use every day, each with a case study: how it started, what it does, what went wrong
            and what I learned. Then AWT, the tool I built at PwC.
          </p>
        </header>
        <ul className={s.list}>
          {items.map((c) => (
            <li key={c.slug}>
              <Link className={s.item} href={"/work/" + c.slug + "/"}>
                <span className={s.cover} style={{ background: `var(--${c.bg})` }}>
                  <BibArt art={c.art} />
                </span>
                <div className={s.about}>
                  <span className={s.count}>{c.count}</span>
                  <h2>{c.name}</h2>
                  <p>{c.summary}</p>
                  <span className={s.go}>Read the case study →</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}

export function CaseStudyPage({ c }: { c: CaseStudy }) {
  const i = caseStudies.findIndex((x) => x.slug === c.slug);
  const prev = caseStudies[i - 1];
  const next = caseStudies[i + 1];
  return (
    <main id="main" className={s.page}>
      <div className="wrap">
        <div className={s.top}>
          <BackLink className={s.back} href="/#projects">
            ← Back to projects
          </BackLink>
          <span className={s.count}>Case study {num(i)}</span>
        </div>

        <header className={s.head}>
          <div className={s.row}>
            <h1>{c.name}</h1>
            <span className={s.sticker}>{c.kind}</span>
          </div>
          <p className={s.tagline}>{c.tagline}</p>
          <p className={s.summary}>{c.summary}</p>
          <div className={s.links}>
            {c.live && (
              <a className={s.btn} data-primary="" href={c.live.url} target="_blank" rel="noopener">
                Live app ↗
              </a>
            )}
            {c.repo ? (
              <a className={s.btn} href={c.repo} target="_blank" rel="noopener">
                Code ↗
              </a>
            ) : (
              <span className={s.badge}>Private repo</span>
            )}
          </div>
          {c.live?.note && <p className={s.note}>{c.live.note}</p>}
        </header>

        {c.shots.length > 0 && (
          <div className={s.shots}>
            {c.shots.map((x) => (
              <figure key={x.src} className={s.shot}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={x.src} alt={x.alt} width={520} height={1013} fetchPriority="low" decoding="async" />
              </figure>
            ))}
          </div>
        )}

        <div className={s.grid}>
          <section className={[s.card, s.wide, s.why].join(" ")}>
            <h2>{labels.whyINeededIt}</h2>
            {c.why.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>
          <section className={s.card}>
            <h2>Tech stack</h2>
            <ul className={s.chips}>
              {c.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
          <section className={s.card}>
            <h2>How it started</h2>
            {c.origin.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>
          <section className={s.card}>
            <h2>Features</h2>
            <ul>
              {c.features.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
          <section className={s.card}>
            <h2>Problems and challenges</h2>
            <ul className={s.problems}>
              {c.problems.map((p) => (
                <li key={p.title}>
                  <b>{p.title}</b>
                  {p.text}
                </li>
              ))}
            </ul>
          </section>
          {c.architecture && (
            <section className={[s.card, s.wide].join(" ")}>
              <h2>How it is built</h2>
              <ul className={s.problems}>
                {c.architecture.map((p) => (
                  <li key={p.title}>
                    <b>{p.title}</b>
                    {p.text}
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section className={[s.card, s.wide].join(" ")}>
            <h2>What I learned</h2>
            <ul>
              {c.learned.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
        </div>

        <nav className={s.next} aria-label="More case studies">
          {prev && (
            <Link href={"/work/" + prev.slug + "/"}>
              <small>← Previous</small>
              {prev.name}
            </Link>
          )}
          {next && (
            <Link href={"/work/" + next.slug + "/"}>
              <small>Next →</small>
              {next.name}
            </Link>
          )}
          {!next && (
            <Link href="/work/awt/">
              <small>Next →</small>
              AWT
            </Link>
          )}
        </nav>
      </div>
    </main>
  );
}

export const workMeta = (c?: CaseStudy): Metadata =>
  c
    ? {
        title: c.name + " case study | " + site.name.full,
        description: c.tagline + " " + c.summary,
        alternates: { canonical: "/work/" + c.slug + "/" },
      }
    : {
        title: "Work | " + site.name.full,
        description: "Four apps I built, with case studies: Finance Pro, LifeOS, Fortis and Klick.",
        alternates: { canonical: "/work/" },
      };
