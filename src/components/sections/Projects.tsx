import { projects } from "@/config/content/projects";
import Bib from "./Bib";
import BibRow from "./BibRow";
import Section from "./Section";
import s from "./Projects.module.css";

/** title lines on a bib, each title as big as its own longest line allows, up to a ceiling */
const TITLE_MAX = 40;
const titleLines = (p: (typeof projects)[number]) => p.lines ?? [p.name];
const titleSize = (lines: string[]) =>
  Math.min(TITLE_MAX, Math.floor(212 / (Math.max(...lines.map((l) => l.length)) * 0.74)));

export default function Projects() {
  return (
    <Section id="projects">
      <div className="wrap">
        <BibRow className={s.bibs}>
          {projects.map((p, i) => (
            <li key={p.name}>
              <Bib
                project={p}
                number={String(i + 1).padStart(2, "0")}
                lines={titleLines(p)}
                titleSize={titleSize(titleLines(p))}
              />
            </li>
          ))}
        </BibRow>
      </div>
    </Section>
  );
}
