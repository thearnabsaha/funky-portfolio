import { Fragment } from "react";
import { labels } from "@/config/sections";
import { story } from "@/config/content/story";
import Section from "./Section";
import { RelayScene } from "./StoryArt";
import s from "./Story.module.css";

/** **bold** in config text */
const rich = (t: string) => t.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part));

/** The AWT story: a short narrative, content in src/config/content/story.ts. */
export default function Story() {
  const chapters = [...story.chapters, ...story.more];
  return (
    <Section id="story">
      <div className="wrap">
        <div className={s.hero}>
          <div className={s.heading}>
            <span className={s.name}>{story.name}</span>
            <span className={s.kicker}>{story.kicker}</span>
          </div>
          <RelayScene className={s.relay} />
        </div>
        <ol className={s.chapters}>
          {chapters.map((c, i) => (
            <Fragment key={c.label}>
              {i === story.quote.after && (
                <li className={s.quote}>
                  <blockquote>{story.quote.text}</blockquote>
                  <span>{story.quote.note}</span>
                </li>
              )}
              <li className={c.tone === "lesson" ? s.card + " " + s.lesson : s.card} data-n={`${labels.km} ${i + 1}`}>
                <h3>{c.label}</h3>
                {c.text.map((p) => (
                  <p key={p}>{rich(p)}</p>
                ))}
              </li>
            </Fragment>
          ))}
          <li className={`${s.card} ${s.stack}`} data-n="★">
            <h3>{story.stackLabel}</h3>
            <ul className={s.chips}>
              {story.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </li>
        </ol>
      </div>
    </Section>
  );
}
