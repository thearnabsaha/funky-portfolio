import { brands, learning, xAsOf, xCopy } from "@/config/content/xposts";
import type { XPost } from "@/config/content/xposts";
import { AidStation, Awning } from "./BrandArt";
import CheerScene from "./CheerScene";
import Section from "./Section";
import s from "./XPosts.module.css";

/** 14582 -> 14.6K */
const fmt = (n: number) =>
  n >= 1_000_000
    ? `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`
    : n >= 1000
      ? `${(n / 1000).toFixed(n >= 10_000 ? 1 : 2).replace(/\.?0+$/, "")}K`
      : String(n);

function Views({ n }: { n: number }) {
  return (
    <span className={s.views}>
      <b>{fmt(n)}</b> {xCopy.views}
    </span>
  );
}

function Learn({ p }: { p: XPost }) {
  return (
    <li className={s.learn}>
      <a href={p.url} target="_blank" rel="noopener" aria-label={`${xCopy.watch}: ${p.title}`}>
        <span className={s.thumb}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.thumb} alt="" width={640} height={360} loading="lazy" decoding="async" />
          <span className={s.play} aria-hidden="true">
            ▶
          </span>
        </span>
        <span className={s.meta}>
          <Views n={p.views} />
          <span>{p.date}</span>
        </span>
        <b className={s.pt}>{p.title}</b>
        <span className={s.pp}>{p.text}</span>
        <span className={s.go}>{xCopy.watch} ↗</span>
      </a>
    </li>
  );
}

/** Learning in public (my most viewed study videos) and the brands I've posted for. Content: config/content/xposts.ts */
export default function XPosts() {
  return (
    <Section id="x">
      <CheerScene />
      <div className="wrap">
        <h3 className={s.h}>{xCopy.learningTitle}</h3>
        <p className={s.sub}>{xCopy.learningText}</p>
        <ul className={s.row}>
          {learning.map((p) => (
            <Learn key={p.id} p={p} />
          ))}
        </ul>

        <h3 className={s.h}>{xCopy.brandsTitle}</h3>
        <p className={s.sub}>{xCopy.brandsText}</p>
        <div className={s.brands}>
          {brands.map((b) => (
            <section key={b.name} className={s.brand}>
              <Awning className={s.awning} color={b.awning} />
              <header>
                <span className={s.logo} style={{ background: b.mark.bg, color: b.mark.fg }}>
                  {b.name}
                </span>
                <a href={`https://x.com/${b.handle}`} target="_blank" rel="noopener">
                  @{b.handle}
                </a>
              </header>
              <ul>
                {b.posts.map((p) => (
                  <li key={p.id}>
                    <a href={p.url} target="_blank" rel="noopener">
                      {p.tag && <em className={s.tag}>{p.tag}</em>}
                      <b>{p.title}</b>
                      <span className={s.pp}>{p.text}</span>
                      <span className={s.meta}>
                        <Views n={p.views} />
                        <span>
                          {p.date} · {xCopy.openPost} ↗
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className={s.spare}>
                <AidStation />
              </div>
            </section>
          ))}
        </div>
        <p className={s.foot}>
          View counts from the X API, {xAsOf}.{" "}
          <a href={xCopy.profile} target="_blank" rel="me noopener">
            {xCopy.follow} ↗
          </a>
        </p>
      </div>
    </Section>
  );
}
