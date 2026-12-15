import { about } from "@/config/content/about";
import sec from "./Section.module.css";
import s from "./MyStory.module.css";

/** A personal extra after Contact. Not a rail checkpoint, so Contact stays the finish line. Content: config/content/about.ts */
export default function MyStory() {
  const b = about.book;
  return (
    <section id="my-story" aria-labelledby="my-story-title" className={`${sec.section} ${s.story}`}>
      <div className="wrap">
        <div className={sec.head}>
          <span className="tape">{about.tape}</span>
          <div className={sec.title}>
            <h2 id="my-story-title">{about.title}</h2>
            <span className={sec.alias} aria-hidden="true">
              {about.alias}
            </span>
          </div>
        </div>
        <div className={s.grid}>
          <div className={s.text}>
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className={s.side}>
            <h3>{about.hobbiesTitle}</h3>
            <ul className={s.hobbies}>
              {about.hobbies.map((h) => (
                <li key={h.label}>
                  <span aria-hidden="true">{h.icon}</span>
                  {h.label}
                </li>
              ))}
            </ul>
            <div className={s.book}>
              <span className={s.spine} aria-hidden="true" />
              <div>
                <small>{b.label}:</small>
                <b>{b.title}</b>
                {b.author && <span>{b.author}</span>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
