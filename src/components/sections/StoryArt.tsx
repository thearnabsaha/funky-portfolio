import type { ReactNode } from "react";

const ink = "var(--ink)";
const line = { stroke: ink, strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const thin = { ...line, strokeWidth: 2.5 } as const;
const display = { fontFamily: "var(--font-display)", textAnchor: "middle", fill: ink } as const;

/** a bent arm or leg: an ink line with a thinner coloured line on top */
const Limb = ({ d, w, fill }: { d: string; w: number; fill: string }) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={ink} strokeWidth={w + 6} />
    <path d={d} stroke={fill} strokeWidth={w} />
  </g>
);

const Shoe = ({ x, y, turn, fill }: { x: number; y: number; turn: number; fill: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`} {...thin}>
    <path d="M-8 -6H7Q9 1 18 3Q23 4 24 8H-10Q-12 2 -8 -6Z" fill={fill} />
    <path d="M-10 7H24Q25 12 21 12H-8Q-11 12 -10 7Z" fill="var(--white)" />
  </g>
);

type Look = { skin: string; vest: string; shorts: string; shoe: string; hair: string; band: string };
const ARNAB: Look = {
  skin: "var(--runner-skin)",
  vest: "var(--pink)",
  shorts: "var(--runner-shorts)",
  shoe: "var(--acid)",
  hair: "var(--runner-hair)",
  band: "var(--pink)",
};

/** A runner in mid-stride, facing right; 0,0 is the hip and the front sole lands 46 below it. */
function Runner({
  x,
  y,
  scale = 1,
  look,
  bib,
  near,
  far,
  held,
}: {
  x: number;
  y: number;
  scale?: number;
  look: Look;
  bib: string;
  /** elbow and hand of the near and the far arm */
  near: [number, number, number, number];
  far: [number, number, number, number];
  /** drawn at the near hand, under the fingers */
  held?: ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <Limb d={`M8 -62L${far[0]} ${far[1]}L${far[2]} ${far[3]}`} w={10} fill={look.skin} />
      <circle cx={far[2]} cy={far[3]} r="7" fill={look.skin} {...thin} />
      {/* back leg */}
      <Limb d="M-2 -14L-14 14L-46 12" w={12} fill={look.skin} />
      <Shoe x={-50} y={13} turn={78} fill={look.shoe} />
      <Limb d="M-2 -14L-10 5" w={18} fill={look.shorts} />
      {/* front leg */}
      <Limb d="M4 -14L32 4L26 32" w={12} fill={look.skin} />
      <Shoe x={26} y={34} turn={0} fill={look.shoe} />
      <Limb d="M4 -14L21 -3" w={18} fill={look.shorts} />
      {/* neck, vest, bib */}
      <path d="M4 -84L2 -66H18L18 -84Z" fill={look.skin} {...thin} />
      <path
        d="M-9 -70Q-1 -74 3 -71Q10 -62 18 -72Q23 -73 26 -68Q28 -38 17 -10Q2 -4 -15 -12Q-18 -44 -9 -70Z"
        fill={look.vest}
        {...line}
      />
      <g transform="rotate(4 4 -38)">
        <rect x="-13" y="-50" width="34" height="22" rx="2" fill="var(--white)" {...thin} />
        <text
          {...display}
          x={bib.length > 2 ? 1 : 4}
          y={bib.length > 2 ? -35 : -34}
          fontSize={bib.length > 2 ? 9.5 : 14}
        >
          {bib}
        </text>
      </g>
      {/* head */}
      <path d="M-8 -98C-8 -120 30 -120 30 -98C30 -84 22 -77 12 -77S-8 -84 -8 -98Z" fill={look.skin} {...line} />
      <path
        d="M-8 -93C-18 -96 -17 -110 -9 -111C-10 -121 3 -127 9 -121C16 -128 30 -124 30 -114C35 -112 34 -105 30 -103C22 -108 8 -108 2 -103C0 -98 -2 -94 -8 -93Z"
        fill={look.hair}
        {...line}
      />
      <path d="M-10 -101C2 -109 20 -110 31 -105" fill="none" stroke={ink} strokeWidth="9" strokeLinecap="round" />
      <path
        d="M-10 -101C2 -109 20 -110 31 -105"
        fill="none"
        stroke={look.band}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path d="M-11 -101L-24 -107L-21 -99L-25 -93Z" fill={look.band} {...thin} />
      <circle cx="1" cy="-94" r="4" fill={look.skin} {...thin} />
      <circle cx="15" cy="-97" r="2.3" fill={ink} />
      <circle cx="25" cy="-97" r="2.3" fill={ink} />
      <path d="M11 -89Q17 -88 24 -90Q24 -81 18 -81T11 -89Z" fill={ink} />
      <path d="M14 -83Q18 -87 22 -84Q20 -81 18 -81T14 -83Z" fill="var(--pink)" />
      {held}
      <Limb d={`M2 -62L${near[0]} ${near[1]}L${near[2]} ${near[3]}`} w={10} fill={look.skin} />
      <circle cx={near[2]} cy={near[3]} r="7" fill={look.skin} {...thin} />
    </g>
  );
}

const Ticket = ({
  x,
  y,
  turn = 0,
  fill,
  text,
}: {
  x: number;
  y: number;
  turn?: number;
  fill: string;
  text: string;
}) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`}>
    <path d="M-25 -13H25V-5A5 5 0 0 0 25 5V13H-25V5A5 5 0 0 0 -25 -5Z" fill={fill} {...thin} />
    <text {...display} y="4" fontSize="10.5">
      {text}
    </text>
  </g>
);

const Road = ({ y, h }: { y: number; h: number }) => (
  <>
    <path d={`M0 ${y}H620V${y + h}H0Z`} fill={ink} />
    <path d={`M16 ${y + h / 2}H620`} stroke="var(--paper)" strokeWidth="3" strokeDasharray="34 28" />
  </>
);

/** What AWT does, as a relay: a request leaves ServiceNow and is run over to the Azure DevOps board, in sync both ways. */
export function RelayScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 620 330" aria-hidden="true">
      {/* the route overhead, there and back */}
      <path
        d="M96 108C130 34 220 34 276 34M344 34C410 34 486 34 518 78"
        fill="none"
        {...line}
        strokeDasharray="2 10"
        strokeWidth="4"
      />
      <path d="M508 70L521 85L528 66" fill="none" {...line} strokeWidth="4" />
      <path d="M84 97L93 114L107 101" fill="none" {...line} strokeWidth="4" />
      <circle cx="313" cy="37" r="31" fill={ink} />
      <circle cx="310" cy="34" r="31" fill="var(--acid)" {...line} />
      <path d="M294 31A17 17 0 0 1 324 25M326 37A17 17 0 0 1 296 43" fill="none" {...line} strokeWidth="5" />
      <path d="M327 14V28H313ZM293 54V40H307Z" fill={ink} {...thin} />

      {/* ServiceNow: the requests */}
      <path d="M78 246H118V296H78Z" fill="var(--arena-post)" {...line} />
      <path d="M48 300V290Q48 284 54 284H142Q148 284 148 290V300Z" fill="var(--arena-post)" {...line} />
      <rect x="22" y="134" width="160" height="122" rx="9" fill={ink} />
      <rect x="18" y="130" width="160" height="122" rx="9" fill="var(--white)" {...line} />
      <path d="M18 158V139Q18 130 27 130H169Q178 130 178 139V158Z" fill="var(--pink)" {...line} />
      <text {...display} x="98" y="150" fontSize="15">
        ServiceNow
      </text>
      {["var(--acid)", "var(--cyan)", "var(--pink)"].map((c, i) => (
        <g key={c}>
          <rect x="30" y={168 + i * 27} width="20" height="18" rx="3" fill={c} {...thin} />
          <path d={`M60 ${173 + i * 27}H${[160, 142, 152][i]}M60 ${182 + i * 27}H${[126, 160, 118][i]}`} {...thin} />
        </g>
      ))}

      {/* Azure DevOps: the board */}
      <path d="M462 240L450 300M584 240L596 300" {...line} strokeWidth="8" />
      <rect x="442" y="106" width="170" height="142" rx="6" fill={ink} />
      <rect x="438" y="102" width="170" height="142" rx="6" fill="var(--white)" {...line} />
      <path d="M438 130V108Q438 102 444 102H602Q608 102 608 108V130Z" fill="var(--blue)" {...line} />
      <text {...display} x="523" y="122" fontSize="15" style={{ fill: "var(--white)" }}>
        Azure DevOps
      </text>
      <path d="M495 130V244M551 130V244" {...thin} strokeDasharray="5 6" />
      {(
        [
          [446, 140, "var(--pink)"],
          [446, 172, "var(--acid)"],
          [446, 204, "var(--cyan)"],
          [503, 140, "var(--cyan)"],
          [503, 172, "var(--pink)"],
          [560, 140, "var(--acid)"],
        ] as const
      ).map(([x, y, c]) => (
        <g key={`${x}${y}`}>
          <rect x={x} y={y} width="40" height="24" rx="3" fill={c} {...thin} />
          <path d={`M${x + 8} ${y + 9}H${x + 32}M${x + 8} ${y + 16}H${x + 22}`} {...thin} strokeWidth="2" />
        </g>
      ))}
      <path d="M563 187L574 198L596 174" fill="none" {...line} stroke="var(--pink)" strokeWidth="6" />

      <Road y={300} h={30} />
      <path d="M196 190H228M190 214H216" {...line} strokeWidth="4" />
      <Runner
        x={286}
        y={242}
        scale={1.25}
        look={ARNAB}
        bib="AWT"
        far={[-18, -44, -30, -22]}
        near={[26, -40, 50, -54]}
        held={<Ticket x={82} y={-62} turn={-10} fill="var(--acid)" text="RITM" />}
      />
    </svg>
  );
}
