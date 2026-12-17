import type { BibArt as Art } from "@/types/content";

/* Cover art for the bib fronts (and the cards on /work), one per project, drawn in the site palette with ink outlines. */

const ink = "var(--ink)";
const pink = "var(--pink)";
const acid = "var(--acid)";
const blue = "var(--blue)";
const cyan = "var(--cyan)";
const white = "var(--white)";
const paper = "var(--paper)";
/* greys mixed from the palette for dimmed text and rules */
const shade = (pct: number) => `color-mix(in srgb, ${ink} ${pct}%, ${paper})`;
const mono = { fontFamily: "var(--font-mono)", fontWeight: 600 };
const body = { fontFamily: "var(--font-body)", fontWeight: 700 };
const display = { fontFamily: "var(--font-display)" };
const line = { stroke: ink, strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round" } as const;

/** Finance Pro: a rupee coin and a euro coin over a balance chart */
function Finance() {
  const bars = [16, 24, 20, 32, 28, 42];
  return (
    <>
      <circle cx="54" cy="54" r="42" fill={pink} {...line} />
      <circle cx="54" cy="54" r="33" fill="none" stroke={ink} strokeWidth="2" strokeDasharray="3 5" />
      <path d="M39 36 H69 M39 47 H69 M39 36 H50 a11 11 0 0 1 0 22 H40 L62 76" fill="none" {...line} strokeWidth="5" />
      <circle cx="116" cy="74" r="42" fill={white} {...line} />
      <circle cx="116" cy="74" r="33" fill="none" stroke={ink} strokeWidth="2" strokeDasharray="3 5" />
      <path d="M130 60 A19 19 0 1 0 130 88 M92 69 H118 M92 79 H118" fill="none" {...line} strokeWidth="5" />
      <rect x="10" y="126" width="148" height="72" rx="8" fill={ink} {...line} />
      {bars.map((h, i) => (
        <rect key={i} x={22 + i * 22} y={188 - h} width="14" height={h} fill={i === 5 ? pink : acid} />
      ))}
      <path d="M22 160 L52 152 L74 156 L98 142 L118 146 L146 134" fill="none" stroke={white} strokeWidth="3" />
    </>
  );
}

/** Fortis: a loaded barbell over the session receipt it prints */
function Gym() {
  const sets = [
    ["SQUAT", "5×5"],
    ["BENCH", "5×5"],
    ["ROW", "3×8"],
  ];
  return (
    <>
      <path d="M36 48 H132 V190 l-12 9 l-12 -9 l-12 9 l-12 -9 l-12 9 l-12 -9 l-12 9 l-12 -9 Z" fill={white} {...line} />
      <g style={mono} fontSize="13" fill={ink}>
        {sets.map(([name, reps], i) => (
          <g key={name}>
            <text x="46" y={104 + i * 20}>
              {name}
            </text>
            <text x="122" y={104 + i * 20} textAnchor="end">
              {reps}
            </text>
          </g>
        ))}
      </g>
      <path d="M46 154 H122" stroke={ink} strokeWidth="2" strokeDasharray="4 4" />
      <rect x="46" y="162" width="76" height="20" fill={acid} />
      <text x="84" y="177" textAnchor="middle" style={mono} fontSize="13" fill={ink}>
        NEW PR
      </text>
      <g {...line}>
        <rect x="0" y="40" width="168" height="9" rx="4" fill={paper} />
        <rect x="12" y="10" width="15" height="69" rx="4" fill={acid} />
        <rect x="30" y="20" width="11" height="49" rx="4" fill={cyan} />
        <rect x="141" y="10" width="15" height="69" rx="4" fill={acid} />
        <rect x="127" y="20" width="11" height="49" rx="4" fill={cyan} />
      </g>
    </>
  );
}

/** LifeOS: the 24-hour ring, one slot per hour, and the one line for the current hour */
function Day() {
  const now = 14;
  return (
    <>
      <circle cx="84" cy="80" r="78" fill={white} {...line} />
      {Array.from({ length: 24 }, (_, h) => (
        <rect
          key={h}
          x="79"
          y="8"
          width="10"
          height={h === now ? 28 : 22}
          rx="3"
          fill={h === now ? pink : h < 7 ? blue : h < now ? acid : paper}
          stroke={ink}
          strokeWidth="2"
          transform={`rotate(${h * 15} 84 80)`}
        />
      ))}
      <text x="84" y="90" textAnchor="middle" style={display} fontSize="28" fill={ink}>
        24H
      </text>
      <rect x="4" y="170" width="160" height="30" rx="4" fill={ink} {...line} />
      <text x="14" y="190" style={mono} fontSize="13" fill={acid}>
        14:00
      </text>
      <text x="62" y="190" style={mono} fontSize="13" fill={white}>
        deep work
      </text>
      <rect x="137" y="178" width="3" height="15" fill={pink} />
    </>
  );
}

/** Klick: German and English tiles, one pair just matched, and the three articles */
function Tiles() {
  const rows = [
    { de: "Hund", en: "bread", y: 8 },
    { de: "Haus", en: "house", y: 58 },
    { de: "Brot", en: "dog", y: 108 },
  ];
  return (
    <>
      <path d="M70 77 H98" stroke={acid} strokeWidth="8" />
      {rows.map((r, i) => (
        <g key={r.de} style={body} fontSize="17" fill={ink} textAnchor="middle">
          <rect x="3" y={r.y} width="72" height="38" rx="8" fill={i === 1 ? acid : white} {...line} />
          <rect x="93" y={r.y} width="72" height="38" rx="8" fill={i === 1 ? acid : white} {...line} />
          <text x="36" y={r.y + 25}>
            {r.de}
          </text>
          <text x="133" y={r.y + 25}>
            {r.en}
          </text>
        </g>
      ))}
      <circle cx="84" cy="77" r="13" fill={pink} {...line} />
      <path d="M78 77 l4 5 l8 -10" fill="none" {...line} />
      {["der", "die", "das"].map((a, i) => (
        <g key={a} transform={`rotate(${[-4, 2, -2][i]} ${30 + i * 54} 178)`}>
          <rect x={7 + i * 54} y="163" width="46" height="30" fill={[cyan, pink, acid][i]} {...line} />
          <text x={30 + i * 54} y="183" textAnchor="middle" style={mono} fontSize="15" fill={ink}>
            {a}
          </text>
        </g>
      ))}
    </>
  );
}

/** Sandboxed agent: a terminal working inside a taped-off box, padlocked shut */
function Sandbox() {
  return (
    <>
      <rect x="4" y="8" width="160" height="152" rx="10" fill={white} {...line} strokeDasharray="10 8" />
      <rect x="18" y="24" width="132" height="106" rx="8" fill={ink} {...line} />
      <path d="M18 44 V32 a8 8 0 0 1 8 -8 H142 a8 8 0 0 1 8 8 V44 Z" fill={pink} {...line} />
      <g fill={ink}>
        <circle cx="30" cy="34" r="3" />
        <circle cx="41" cy="34" r="3" />
        <circle cx="52" cy="34" r="3" />
      </g>
      <g style={mono} fontSize="13">
        <text x="28" y="66" fill={white}>
          $ fix issue
        </text>
        <text x="28" y="85" fill={shade(45)}>
          edit, run…
        </text>
        <text x="28" y="104" fill={acid}>
          tests pass
        </text>
      </g>
      <path d="M116 99 l5 5 l9 -11" fill="none" stroke={acid} strokeWidth="3" strokeLinecap="round" />
      <path d="M67 160 V148 a17 17 0 0 1 34 0 V160" fill="none" stroke={ink} strokeWidth="14" />
      <path d="M67 160 V148 a17 17 0 0 1 34 0 V160" fill="none" stroke={paper} strokeWidth="8" />
      <rect x="54" y="156" width="60" height="44" rx="6" fill={acid} {...line} />
      <circle cx="84" cy="174" r="6" fill={ink} />
      <path d="M84 174 V188" {...line} strokeWidth="5" />
    </>
  );
}

/** German RAG lab: a stack of documents, and the magnifier that finds the right passage */
function Search() {
  return (
    <>
      <rect x="44" y="6" width="104" height="134" rx="4" fill={cyan} {...line} transform="rotate(8 96 73)" />
      <rect x="28" y="12" width="104" height="134" rx="4" fill={acid} {...line} transform="rotate(-3 80 79)" />
      <rect x="14" y="20" width="104" height="140" rx="4" fill={white} {...line} />
      <text x="26" y="50" style={display} fontSize="20" fill={ink}>
        DE
      </text>
      <g stroke={shade(35)} strokeWidth="5" strokeLinecap="round">
        <path d="M28 66 H104 M28 80 H92 M28 94 H104 M28 108 H70 M28 122 H62 M28 136 H58" />
      </g>
      <path d="M134 164 L158 192" stroke={ink} strokeWidth="16" strokeLinecap="round" />
      <path d="M137 167 L157 191" stroke={blue} strokeWidth="9" strokeLinecap="round" />
      <circle cx="108" cy="134" r="38" fill={white} {...line} strokeWidth="6" />
      <rect x="80" y="124" width="56" height="18" fill={acid} />
      <g stroke={ink} strokeWidth="5" strokeLinecap="round">
        <path d="M88 114 H126 M86 133 H130 M88 152 H122" />
      </g>
    </>
  );
}

/** MCP security: injected instructions break on the guardrail shield in front of the tool plug */
function Shield() {
  return (
    <>
      <path d="M84 8 L150 32 V96 C150 146 118 178 84 196 C50 178 18 146 18 96 V32 Z" fill={white} {...line} />
      <path d="M84 8 L150 32 V96 C150 146 118 178 84 196 Z" fill={cyan} {...line} />
      <path d="M84 24 L136 43 V96 C136 136 112 162 84 179 C56 162 32 136 32 96 V43 Z" fill="none" {...line} />
      <path d="M84 128 V152 a10 10 0 0 0 20 0" fill="none" {...line} strokeWidth="6" />
      <g {...line}>
        <rect x="66" y="62" width="9" height="24" fill={paper} />
        <rect x="93" y="62" width="9" height="24" fill={paper} />
        <path d="M56 84 H112 V102 a28 28 0 0 1 -56 0 Z" fill={pink} />
      </g>
      <path d="M72 102 l9 10 l16 -19" fill="none" {...line} strokeWidth="5" />
      <g fill={pink} {...line}>
        <path d="M0 60 h16 v-8 l16 14 l-16 14 v-8 h-16 Z" />
        <path d="M0 112 h16 v-8 l16 14 l-16 14 v-8 h-16 Z" />
      </g>
      <g {...line} strokeWidth="4">
        <path d="M40 54 l7 -7 M42 66 h9 M40 106 l7 -7 M42 118 h9" />
      </g>
    </>
  );
}

/** AWT: a ServiceNow request and an Azure DevOps work item, kept in sync both ways */
function Sync() {
  return (
    <>
      <g {...line} fill="none" strokeWidth="6">
        <path d="M112 40 H128 a14 14 0 0 1 14 14 V112" />
        <path d="M130 102 L142 116 L154 102" />
        <path d="M56 164 H40 a14 14 0 0 1 -14 -14 V92" />
        <path d="M14 102 L26 88 L38 102" />
      </g>
      <rect x="4" y="10" width="108" height="66" rx="6" fill={acid} {...line} />
      <rect x="56" y="128" width="108" height="66" rx="6" fill={pink} {...line} />
      <g style={display} fontSize="22" fill={ink}>
        <text x="16" y="40">
          RITM
        </text>
        <text x="68" y="158">
          PBI
        </text>
      </g>
      <g stroke={ink} strokeWidth="5" strokeLinecap="round">
        <path d="M18 54 H92 M18 65 H70 M70 172 H144 M70 183 H122" />
      </g>
      <circle cx="84" cy="102" r="17" fill={cyan} {...line} />
      <path d="M76 102 l6 7 l11 -13" fill="none" {...line} strokeWidth="4" />
    </>
  );
}

const arts: Record<Art, () => React.JSX.Element> = {
  finance: Finance,
  gym: Gym,
  day: Day,
  tiles: Tiles,
  sandbox: Sandbox,
  search: Search,
  shield: Shield,
  sync: Sync,
};

export default function BibArt({ art, className }: { art: Art; className?: string }) {
  const Art = arts[art];
  return (
    <svg className={className} viewBox="0 0 168 204" aria-hidden="true" focusable="false">
      <Art />
    </svg>
  );
}
