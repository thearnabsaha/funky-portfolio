import { Fan } from "./CheerScene";

const ink = "var(--ink)";
const line = { stroke: ink, strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const thin = { ...line, strokeWidth: 2.5 } as const;
const display = { fontFamily: "var(--font-display)", textAnchor: "middle", fill: ink } as const;

/** The striped roof that turns a brand card into a race-day tent. */
export function Awning({ color, className }: { color: string; className?: string }) {
  const n = 17;
  return (
    <svg className={className} viewBox={`0 0 ${n * 40} 50`} preserveAspectRatio="none" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <path
          key={i}
          d={`M${i * 40} 2H${i * 40 + 40}V30A20 17 0 0 1 ${i * 40} 30Z`}
          fill={i % 2 ? "var(--white)" : color}
          {...line}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

const Cup = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`} {...thin}>
    <path d="M-9 0L-12 -25H12L9 0Z" fill="var(--white)" />
    <path d="M-10.5 -12H10.500L9.6 -5H-9.600Z" fill="var(--blue)" stroke="none" />
    <ellipse cy="-25" rx="12" ry="3.5" fill="var(--cyan)" />
  </g>
);

/** Drinks table with two helpers. Fills the spare room at the foot of the shorter brand card. */
export function AidStation({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 610 230" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <Fan
        x={196}
        y={82}
        skin="#8D5A3A"
        shirt="var(--pink)"
        hair="cap"
        left={[-60, 62, -84, 26]}
        right={[50, 72, 34, 92]}
        bob={0.3}
      >
        <Cup x={-88} y={24} />
      </Fan>
      <Fan
        x={416}
        y={82}
        skin="#F2C9A5"
        shirt="var(--blue)"
        hair="bun"
        hairColor="#8A3B1E"
        left={[-50, 72, -34, 92]}
        right={[60, 62, 84, 26]}
        bob={0}
      >
        <Cup x={88} y={24} />
      </Fan>
      {/* table */}
      <path d="M84 160H526V240H84Z" fill="var(--acid)" {...line} />
      <rect x="76" y="152" width="458" height="14" rx="4" fill="var(--white)" {...line} />
      <text {...display} x="305" y="207" fontSize="26">
        AID STATION
      </text>
      {/* cups */}
      {[266, 292, 318, 344].map((x) => (
        <Cup key={x} x={x} y={152} />
      ))}
      {[279, 305, 331].map((x) => (
        <Cup key={x} x={x} y={123} />
      ))}
      {[292, 318].map((x) => (
        <Cup key={x} x={x} y={94} />
      ))}
      <Cup x={305} y={65} />
      {/* bananas */}
      <g fill="var(--runner-gold)" {...line}>
        <path d="M104 122C98 150 124 160 146 146C130 144 116 136 112 120Z" />
        <path d="M106 120C108 144 134 152 152 136C136 136 122 130 114 117Z" />
        <path d="M103 123L106 112L114 113L115 120Z" fill={ink} />
      </g>
      {/* orange halves */}
      {[470, 500].map((x) => (
        <g key={x} {...line}>
          <path d={`M${x - 15} 136H${x + 15}A15 15 0 0 1 ${x - 15} 136Z`} fill="#FF8A1F" />
          <ellipse cx={x} cy="136" rx="15" ry="5" fill="#FFC56B" />
        </g>
      ))}
    </svg>
  );
}
