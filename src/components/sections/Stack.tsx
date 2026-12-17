import { watchGroups, watchLevels } from "@/config/content/stack";
import { colors } from "@/config/theme";
import type { WatchLevel } from "@/types/content";
import Section from "./Section";
import WatchSpin from "./WatchSpin";
import s from "./Stack.module.css";

/** the dial: centre and radius in the 120 x 134 drawing */
const CX = 60,
  CY = 74,
  R = 33;
const levels = Object.keys(watchLevels) as WatchLevel[];

/** the filled part of the dial, clockwise from 12 */
function Fill({ level, color }: { level: WatchLevel; color: string }) {
  const f = watchLevels[level].fill;
  if (f >= 1) return <circle cx={CX} cy={CY} r={R} fill={color} />;
  const a = f * Math.PI * 2;
  const x = (CX + R * Math.sin(a)).toFixed(2),
    y = (CY - R * Math.cos(a)).toFixed(2);
  return <path d={`M${CX} ${CY}V${CY - R}A${R} ${R} 0 ${f > 0.5 ? 1 : 0} 1 ${x} ${y}Z`} fill={color} />;
}

/** a stopwatch: crown and side buttons, the name printed around the case, the face filled by how much I use it */
function Watch({
  id,
  name,
  level,
  color,
  text,
}: {
  id: string;
  name: string;
  level: WatchLevel;
  color: string;
  text: string;
}) {
  const label = `${name.toUpperCase()} · `;
  // repeat short names so the print always runs all the way round
  const print = label.repeat(Math.max(2, Math.round(40 / label.length)));
  return (
    <li className={s.watch}>
      <svg viewBox="0 0 120 134" aria-hidden="true">
        <g stroke={colors.ink} strokeWidth="3" strokeLinejoin="round">
          <rect x="54" y="9" width="12" height="13" fill={colors.paper2} />
          <rect x="46" y="1.5" width="28" height="11" rx="3" fill={color} />
          <rect
            x="-7"
            y="-7"
            width="14"
            height="13"
            rx="3"
            fill={colors.paper2}
            transform="translate(99 33) rotate(43)"
          />
          <circle cx={CX} cy={CY} r="56" fill={color} />
        </g>
        <path id={id} d={`M${CX - 41.5},${CY} a41.5,41.5 0 1,1 83,0 a41.5,41.5 0 1,1 -83,0`} fill="none" />
        <text fontFamily="var(--font-mono)" fontWeight="600" fontSize="10.5" fill={text}>
          <textPath href={`#${id}`} textLength="258" lengthAdjust="spacingAndGlyphs">
            {print}
          </textPath>
        </text>
        <circle cx={CX} cy={CY} r={R + 2} fill={colors.white} stroke={colors.ink} strokeWidth="3" />
        <Fill level={level} color={colors.acid} />
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            d={`M${CX} ${CY - R + 1}V${CY - R + (i % 3 ? 5 : 9)}`}
            stroke={colors.ink}
            strokeWidth={i % 3 ? 1.6 : 2.8}
            transform={`rotate(${i * 30} ${CX} ${CY})`}
          />
        ))}
        <g className={s.hand} data-spin="">
          <path d={`M${CX} ${CY + 10}V${CY - 25}`} stroke={colors.ink} strokeWidth="3.4" strokeLinecap="round" />
          <path
            d={`M${CX - 4.5} ${CY - 17}L${CX} ${CY - 28}L${CX + 4.5} ${CY - 17}Z`}
            fill={colors.pink}
            stroke={colors.ink}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </g>
        <circle cx={CX} cy={CY} r="4.6" fill={colors.pink} stroke={colors.ink} strokeWidth="2.4" />
      </svg>
      <b>{name}</b>
      <small>{level}</small>
    </li>
  );
}

export default function Stack() {
  return (
    <Section id="stack">
      <div className="wrap">
        <ul className={s.legend}>
          {levels.map((l) => (
            <li key={l}>
              <svg viewBox="22 36 76 76" aria-hidden="true">
                <circle cx={CX} cy={CY} r={R + 2} fill={colors.white} stroke={colors.ink} strokeWidth="5" />
                <Fill level={l} color={colors.acid} />
              </svg>
              <span>
                <b>{l}</b> {watchLevels[l].note}
              </span>
            </li>
          ))}
        </ul>
        <WatchSpin className={s.groups}>
          {watchGroups.map((g, gi) => (
            <div key={g.name}>
              <h3>{g.name}</h3>
              <ul className={s.watches}>
                {g.items.map((it, i) => (
                  <Watch
                    key={it.name}
                    id={`watch-${gi}-${i}`}
                    name={it.name}
                    level={it.level}
                    color={colors[g.color]}
                    text={colors[g.text]}
                  />
                ))}
              </ul>
            </div>
          ))}
        </WatchSpin>
      </div>
    </Section>
  );
}
