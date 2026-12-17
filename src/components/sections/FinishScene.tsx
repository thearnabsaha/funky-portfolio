import { labels } from "@/config/sections";
import { site } from "@/config/site";

const ink = "var(--ink)";
const line = { stroke: ink, strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const km = labels.raceKm.toFixed(1);

/** The spectators: skin, shirt, hair and what they hold up, one tile of the crowd. */
const CROWD = [
  ["#EDB48A", "var(--pink)", "#3A2416", "arms"],
  ["#8D5A3A", "var(--acid)", "#1A120C", "flag"],
  ["#F2C9A5", "var(--blue)", "#C98A2B", "none"],
  ["#C98A5C", "var(--white)", "#2A1A10", "arms"],
  ["#6F4329", "var(--cyan)", "#120C08", "none"],
  ["#F0C19B", "var(--acid)", "#8A3B1E", "arms"],
  ["#D79B6C", "var(--pink)", "#20140C", "none"],
  ["#A86D45", "var(--blue)", "#1A120C", "sign"],
] as const;

/** The cheering crowd behind steel barriers, a tile that repeats to any width. */
export function Crowd({ className }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true">
      <defs>
        <pattern id="arena-crowd" width="480" height="170" patternUnits="userSpaceOnUse">
          {CROWD.map(([skin, shirt, hair, act], i) => {
            const x = 30 + i * 60,
              y = i % 2 ? 62 : 50;
            return (
              <g key={x} {...line} strokeWidth="2.5">
                {act === "arms" && (
                  <path
                    d={`M${x - 15} ${y + 36}L${x - 23} ${y - 8}M${x + 15} ${y + 36}L${x + 23} ${y - 8}`}
                    stroke={skin}
                    strokeWidth="8"
                  />
                )}
                {act === "flag" && (
                  <>
                    <path d={`M${x + 20} ${y + 50}V${y - 44}`} />
                    <path d={`M${x + 20} ${y - 44}L${x + 46} ${y - 34}L${x + 20} ${y - 22}Z`} fill={shirt} />
                  </>
                )}
                {act === "sign" && (
                  <>
                    <path d={`M${x} ${y - 14}V${y - 4}`} strokeWidth="5" />
                    <rect x={x - 27} y={y - 46} width="54" height="30" rx="3" fill="var(--white)" />
                    <text
                      x={x}
                      y={y - 25}
                      textAnchor="middle"
                      fontFamily="var(--font-display)"
                      fontSize="17"
                      fill={ink}
                      stroke="none"
                    >
                      GO!
                    </text>
                  </>
                )}
                <path
                  d={`M${x - 22} 170V${y + 40}Q${x - 22} ${y + 22} ${x} ${y + 22}T${x + 22} ${y + 40}V170Z`}
                  fill={shirt}
                />
                <circle cx={x} cy={y + 8} r="15" fill={skin} />
                <path
                  d={`M${x - 15} ${y + 8}A15 15 0 0 1 ${x + 15} ${y + 8}Q${x} ${y - 4} ${x - 15} ${y + 8}Z`}
                  fill={hair}
                />
                <path d={`M${x - 5} ${y + 14}Q${x} ${y + 20} ${x + 5} ${y + 14}`} fill="none" strokeWidth="2" />
              </g>
            );
          })}
          {/* barriers, every other one wearing a banner */}
          {[0, 160, 320].map((x, i) => (
            <g key={x} stroke={ink} strokeWidth="2.5">
              <path
                d={Array.from({ length: 11 }, (_, k) => `M${x + 15 + k * 13} 102V160`).join("")}
                stroke="var(--arena-steel)"
              />
              <rect x={x + 5} y="98" width="150" height="64" rx="6" fill="none" stroke={ink} strokeWidth="7" />
              <rect
                x={x + 5}
                y="98"
                width="150"
                height="64"
                rx="6"
                fill="none"
                stroke="var(--arena-post)"
                strokeWidth="3"
              />
              <rect
                x={x + 10}
                y="112"
                width="140"
                height="36"
                fill={["var(--pink)", "var(--acid)", "var(--white)"][i]}
              />
              <text
                x={x + 80}
                y="138"
                textAnchor="middle"
                fontFamily="var(--font-display)"
                fontSize="21"
                fill={ink}
                stroke="none"
              >
                {[site.location.split(",")[0].toUpperCase(), "", "GO GO GO"][i]}
              </text>
            </g>
          ))}
        </pattern>
      </defs>
      <rect y="1" width="100%" height="169" fill="url(#arena-crowd)" />
    </svg>
  );
}

/** a paper cup of water, its foot at (x, y) */
const Cup = ({ x, y, turn = 0 }: { x: number; y: number; turn?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`} {...line} strokeWidth="2.5">
    <path d="M-8 0L-11 -22H11L8 0Z" fill="var(--white)" />
    <path d="M-9.4 -10H9.4L8.6 -4H-8.6Z" fill="var(--blue)" stroke="none" />
    {!turn && <ellipse cx="0" cy="-22" rx="11" ry="3" fill="var(--cyan)" />}
  </g>
);

/**
 * Props either side of the contact board, drawn in code: a water table and a beach flag on the left, the race clock on
 * the right. Each stands against its edge of the board (Finish.module.css); the crowd and the road behind them repeat.
 */
export function WaterTable({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 560" aria-hidden="true">
      {/* beach flag */}
      <path d="M12 560V284" stroke={ink} strokeWidth="6" strokeLinecap="round" />
      <path d="M12 272C50 272 58 306 54 350L50 428L14 444Z" fill="var(--pink)" {...line} />
      <text
        transform="translate(41 406) rotate(-90)"
        fontFamily="var(--font-display)"
        fontSize="23"
        letterSpacing="0"
        fill={ink}
      >
        FINISH
      </text>
      {/* water table */}
      <path d="M24 500L16 560M132 500L140 560" stroke={ink} strokeWidth="7" strokeLinecap="round" />
      <path d="M6 478H150L146 538Q134 550 122 540T98 540T74 540T50 540T26 540T10 538Z" fill="var(--acid)" {...line} />
      <rect x="2" y="470" width="152" height="12" rx="3" fill="var(--white)" {...line} />
      <Cup x={24} y={470} />
      <Cup x={50} y={470} />
      <Cup x={76} y={470} />
      <Cup x={102} y={470} />
      <Cup x={128} y={470} />
      <Cup x={37} y={445} />
      <Cup x={63} y={445} />
      <Cup x={89} y={445} />
      <Cup x={30} y={598} turn={96} />
      <Cup x={110} y={622} turn={-82} />
    </svg>
  );
}

export function RaceClock({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="1157 0 146 560" aria-hidden="true">
      {/* race clock on its stand: the distance, not a time */}
      <g transform="translate(0 56)">
        <path
          d="M1192 504L1206 330M1268 504L1254 330M1199 430H1261"
          stroke={ink}
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M1192 504L1206 330M1268 504L1254 330M1199 430H1261"
          stroke="var(--arena-post)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <rect x="1160" y="228" width="140" height="106" rx="10" fill={ink} {...line} />
        <rect x="1168" y="236" width="124" height="26" rx="4" fill="var(--acid)" />
        <text x="1230" y="256" textAnchor="middle" fontFamily="var(--font-display)" fontSize="19" fill={ink}>
          FINISH
        </text>
        <text
          x="1230"
          y="304"
          textAnchor="middle"
          fontFamily="var(--font-mono)"
          fontWeight="700"
          fontSize="38"
          fill="var(--pink)"
        >
          {km}
        </text>
        <text
          x="1230"
          y="325"
          textAnchor="middle"
          fontFamily="var(--font-mono)"
          fontWeight="600"
          fontSize="14"
          fill="var(--white)"
        >
          {labels.km}
        </text>
      </g>
    </svg>
  );
}

/** The giant running shoe parked against the board, in the runner's colours. */
export function BigShoe({ className }: { className?: string }) {
  const s = { ...line, strokeWidth: 5 };
  return (
    <svg className={className} viewBox="0 0 264 168" aria-hidden="true">
      <path
        d="M14 118C40 126 70 118 104 122C146 128 196 128 240 112C256 120 256 142 236 150C210 160 50 160 26 156C6 152 4 130 14 118Z"
        fill="var(--white)"
        {...s}
      />
      <path
        d="M12 143C70 154 190 153 248 136C246 143 242 148 236 150C210 160 50 160 26 156C18 154 14 149 12 143Z"
        fill="var(--pink)"
        {...s}
        strokeWidth="4"
      />
      <path d="M38 36L24 8L42 5L50 30Z" fill="var(--pink)" {...s} />
      <path
        d="M40 30C38 64 18 84 14 118C14 124 18 128 26 129C54 133 80 124 110 128C152 134 200 132 238 118C237 98 216 86 190 78C160 68 140 52 128 24C110 40 64 44 40 30Z"
        fill="var(--acid)"
        {...s}
      />
      <path
        d="M18 98C40 98 60 108 62 128C48 130 36 130 26 129C18 128 14 124 14 118C14 110 15 104 18 98Z"
        fill="var(--runner-acid-shade)"
      />
      <path d="M40 30C46 12 118 6 128 24C110 40 64 44 40 30Z" fill="var(--ink)" {...s} />
      <path d="M86 126L112 64L130 74L106 128Z" fill="var(--pink)" {...s} strokeWidth="4" />
      <path d="M120 129L140 84L157 92L140 131Z" fill="var(--pink)" {...s} strokeWidth="4" />
      <path d="M194 131C194 112 203 96 218 89" fill="none" {...s} strokeWidth="4" />
      {[
        [132, 36, 112, 48],
        [141, 51, 121, 64],
        [154, 63, 135, 77],
        [170, 72, 153, 86],
      ].map(([a, b, c, d]) => (
        <g key={a} strokeLinecap="round">
          <path d={`M${a} ${b}L${c} ${d}`} stroke={ink} strokeWidth="12" />
          <path d={`M${a} ${b}L${c} ${d}`} stroke="var(--white)" strokeWidth="6" />
        </g>
      ))}
      {/* the shoe is mirrored on the page (Finish.module.css), so its number is mirrored back here */}
      <text
        transform="translate(58 94) rotate(-6) scale(-1 1)"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="24"
        fill={ink}
      >
        42
      </text>
    </svg>
  );
}
