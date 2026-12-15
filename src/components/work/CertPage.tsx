import Link from "next/link";
import BackLink from "./BackLink";
import { certStories, type CertStory } from "@/config/content/certstories";
import { labels } from "@/config/sections";
import s from "./Work.module.css";

const views = (n: number) => n.toLocaleString("en-GB");

export function CertPage({ c }: { c: CertStory }) {
  const i = certStories.findIndex((x) => x.slug === c.slug);
  return (
    <main id="main" className={s.page}>
      <div className="wrap">
        <div className={s.top}>
          <BackLink className={s.back} href="/#certificates">
            ← Back to certificates
          </BackLink>
          <span className={s.count}>
            Card {String(i + 1).padStart(2, "0")} / {String(certStories.length).padStart(2, "0")}
          </span>
        </div>

        <header className={s.head}>
          <div className={s.row}>
            <h1>{c.code}</h1>
            <span className={s.sticker}>certificate</span>
          </div>
          <p className={s.tagline}>{c.full}</p>
          <div className={s.certMeta}>
            <span>Earned: {c.earned}</span>
          </div>
          <a className={s.verify} href={c.credential.url} target="_blank" rel="noopener">
            Verify credential on {c.credential.label} ↗
          </a>
          <p className={s.note}>Date: {c.earnedNote}.</p>
        </header>

        <div className={s.grid}>
          <section className={[s.card, s.wide].join(" ")}>
            <h2>Why it matters</h2>
            {c.why.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>

          <section className={[s.card, s.wide, s.why].join(" ")}>
            <h2>{labels.certStory}</h2>
            {c.how.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>

          <section className={[s.card, s.wide].join(" ")}>
            <h2>Proof on X</h2>
            {c.posts.length === 0 ? (
              <p>I did not post about this one. The credential above is the proof.</p>
            ) : (
              <ul className={s.posts}>
                {c.posts.map((p) => (
                  <li key={p.id}>
                    <small>
                      {p.label} · {p.date} · {views(p.views)} views
                    </small>
                    <blockquote>{p.quote}</blockquote>
                    <a
                      className={s.postLink}
                      href={"https://x.com/TheArnabSaha/status/" + p.id}
                      target="_blank"
                      rel="noopener"
                    >
                      Open the post ↗
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className={[s.card, s.wide].join(" ")}>
            <h2>Other certificates</h2>
            <ul className={s.siblings}>
              {certStories
                .filter((x) => x.slug !== c.slug)
                .map((x) => (
                  <li key={x.slug}>
                    <Link href={"/certs/" + x.slug + "/"}>{x.code}</Link>
                  </li>
                ))}
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
