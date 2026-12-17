import type { ReactNode } from "react";
import { site } from "@/config/site";
import Skyline from "./Skyline";
import s from "./CheerScene.module.css";

const ink = "var(--ink)";
const line = { stroke: ink, strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const display = { fontFamily: "var(--font-display)", textAnchor: "middle", fill: ink } as const;

type Hair = "short" | "curly" | "long" | "cap" | "bun" | "beard";
/** elbow x, y, hand x, y */
type ArmTo = [number, number, number, number];

function Arm({ side, to: [ex, ey, hx, hy], skin, shirt }: { side: 1 | -1; to: ArmTo; skin: string; shirt: string }) {
  const x = side * 29;
  const d = `M${x} 48L${ex} ${ey}L${hx} ${hy}`;
  const sleeve = `M${x} 48L${x + (ex - x) * 0.65} ${48 + (ey - 48) * 0.65}`;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={ink} strokeWidth="18" />
      <path d={d} stroke={skin} strokeWidth="12" />
      <path d={sleeve} stroke={ink} strokeWidth="24" />
      <path d={sleeve} stroke={shirt} strokeWidth="18" />
      <circle cx={hx} cy={hy} r="9" fill={skin} stroke={ink} strokeWidth="3" />
    </g>
  );
}

/** A race fan from the waist up, the head centred on 0,0. `prop` is drawn under the hands, `children` over them. */
export function Fan({
  x,
  y,
  skin,
  shirt,
  hair,
  hairColor = "#2A1A10",
  left,
  right,
  prop,
  children,
  bob = 0,
}: {
  x: number;
  y: number;
  skin: string;
  shirt: string;
  hair: Hair;
  hairColor?: string;
  left: ArmTo;
  right: ArmTo;
  prop?: ReactNode;
  children?: ReactNode;
  /** offset in the bounce, in seconds, so the crowd doesn't jump as one */
  bob?: number;
}) {
  const top = "M-22 0C-25 -34 25 -34 22 0C14 -12 -8 -15 -22 0Z";
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={s.bob} style={{ animationDelay: `-${bob}s` }}>
        {hair === "long" && (
          <path d="M-24 -4C-30 -38 30 -38 24 -4L30 38C18 46 -18 46 -30 38Z" fill={hairColor} {...line} />
        )}
        {hair === "bun" && <circle cy="-31" r="11" fill={hairColor} {...line} />}
        <path d="M-9 16H9V38H-9Z" fill={skin} {...line} />
        <path d="M-37 170V58Q-37 34 -13 32Q0 44 13 32Q37 34 37 58V170Z" fill={shirt} {...line} />
        <circle cx="-22" cy="3" r="5" fill={skin} {...line} />
        <circle cx="22" cy="3" r="5" fill={skin} {...line} />
        <path d="M-22 -4C-22 -32 22 -32 22 -4C22 16 12 26 0 26S-22 16 -22 -4Z" fill={skin} {...line} />
        {hair === "beard" && (
          <path
            d="M-22 2C-20 8 -14 6 -10 6H10C14 6 20 8 22 2C22 20 12 30 0 30S-22 20 -22 2Z"
            fill={hairColor}
            {...line}
          />
        )}
        {hair === "curly" ? (
          <g fill={hairColor} {...line}>
            <path d="M-20 -5C-34 -8 -30 -24 -22 -24C-22 -36 -8 -40 -2 -33C6 -41 22 -36 21 -25C32 -23 32 -8 20 -5C14 -14 -12 -15 -20 -5Z" />
            <path
              d="M-12 -25q4 -5 8 0M4 -24q5 -5 9 1"
              fill="none"
              stroke="var(--white)"
              strokeWidth="1.5"
              opacity=".4"
            />
          </g>
        ) : hair === "cap" ? (
          <>
            <path d="M-23 -8C-24 -36 24 -36 23 -8Z" fill="var(--pink)" {...line} />
            <path d="M-4 -10H33Q35 -4 29 -4H-4Z" fill="var(--pink)" {...line} />
          </>
        ) : (
          <path d={top} fill={hairColor} {...line} />
        )}
        <circle cx="-8" cy="1" r="2.6" fill={ink} />
        <circle cx="8" cy="1" r="2.6" fill={ink} />
        <path d="M-8 10Q0 8 8 10Q7 20 0 20T-8 10Z" fill={ink} />
        <path d="M-4 17Q0 13 4 17Q2 20 0 20T-4 17Z" fill="var(--pink)" />
        <path d="M-17 8h5M12 8h5" stroke="var(--pink)" strokeWidth="3" strokeLinecap="round" opacity=".55" />
        {prop}
        <Arm side={-1} to={left} skin={skin} shirt={shirt} />
        <Arm side={1} to={right} skin={skin} shirt={shirt} />
        {children}
      </g>
    </g>
  );
}

const Sign = ({ lines, fill, w, tilt }: { lines: string[]; fill: string; w: number; tilt: number }) => (
  <g transform={`translate(0 -78) rotate(${tilt})`}>
    <rect x={-w / 2} y="-34" width={w} height="68" rx="4" fill={fill} {...line} />
    {lines.map((t, i) => (
      <text key={t} {...display} y={lines.length > 1 ? -3 + i * 25 : 10} fontSize={lines.length > 1 ? 22 : 27}>
        {t}
      </text>
    ))}
  </g>
);

/** Small paper flags on a string, hung in swags. */
const SWAGS = [0, 1, 2, 3].map((k) => k * 360);
const FLAGS = ["var(--pink)", "var(--acid)", "var(--blue)", "var(--white)", "var(--cyan)"];
/** height of the string at t (0..1) along a swag */
const sag = (t: number) => 8 + 4 * 34 * t * (1 - t);

const CONFETTI = Array.from({ length: 46 }, (_, i) => ({
  x: (i * 317 + 40) % 1440,
  y: 34 + ((i * 89) % 150),
  r: (i * 53) % 180,
  c: FLAGS[i % FLAGS.length],
}));

/** The cheer zone: fans with signs, a megaphone, a cowbell and a drum behind the barriers, beside the road. */
export default function CheerScene() {
  const name = site.name.first.toUpperCase();
  return (
    <div className={s.scene} aria-hidden="true">
      <Skyline className={s.city} />
      <svg className={s.art} viewBox="0 0 1440 330" preserveAspectRatio="xMidYMax slice">
        {/* the back rows, flat */}
        <g fill="color-mix(in srgb, var(--blue) 34%, var(--paper))">
          {Array.from({ length: 25 }, (_, i) => {
            const x = i * 60,
              y = 158 + ((i * 7) % 4) * 6;
            return <path key={x} d={`M${x - 27} 290V${y + 40}q0 -18 16 -20a17 17 0 1 1 22 0q16 2 16 20V290Z`} />;
          })}
        </g>
        {SWAGS.map((x0, k) => (
          <g key={x0} {...line} strokeWidth="2.5">
            <path d={`M${x0} 8Q${x0 + 180} 76 ${x0 + 360} 8`} fill="none" />
            {Array.from({ length: 9 }, (_, i) => {
              const a = (i + 0.6) / 9.2,
                b = a + 0.066;
              return (
                <path
                  key={i}
                  d={`M${x0 + a * 360} ${sag(a)}L${x0 + b * 360} ${sag(b)}L${x0 + ((a + b) / 2) * 360} ${sag((a + b) / 2) + 24}Z`}
                  fill={FLAGS[(i + k) % FLAGS.length]}
                />
              );
            })}
          </g>
        ))}
        {CONFETTI.map((c) => (
          <rect
            key={c.x}
            width="9"
            height="5"
            fill={c.c}
            stroke={ink}
            strokeWidth="1"
            transform={`translate(${c.x} ${c.y}) rotate(${c.r})`}
          />
        ))}

        {/* pom-poms */}
        <Fan
          x={96}
          y={166}
          skin="#8D5A3A"
          shirt="var(--pink)"
          hair="bun"
          left={[-52, 24, -46, -22]}
          right={[52, 24, 46, -22]}
          bob={0.2}
        >
          {[-46, 46].map((x) => (
            <path
              key={x}
              transform={`translate(${x} -32)`}
              d="M0 -24L6 -13L17 -18L14 -6L25 0L14 6L17 18L6 13L0 24L-6 13L-17 18L-14 6L-25 0L-14 -6L-17 -18L-6 -13Z"
              fill="var(--acid)"
              {...line}
            />
          ))}
        </Fan>
        {/* sign */}
        <Fan
          x={252}
          y={174}
          skin="#F2C9A5"
          shirt="var(--blue)"
          hair="beard"
          hairColor="#8A3B1E"
          left={[-54, 18, -50, -46]}
          right={[54, 18, 50, -46]}
          prop={<Sign lines={["YOU GOT", "THIS!"]} fill="var(--white)" w={136} tilt={-3} />}
          bob={0.7}
        />
        {/* foam finger */}
        <Fan
          x={404}
          y={164}
          skin="#C98A5C"
          shirt="var(--acid)"
          hair="long"
          hairColor="#1A120C"
          left={[-56, 62, -40, 92]}
          right={[54, 20, 44, -24]}
          bob={0.45}
        >
          <path
            d="M27 -14C20 -30 22 -42 28 -48V-92C28 -106 46 -106 46 -92V-58C62 -62 72 -52 70 -38C69 -26 66 -18 62 -12Z"
            fill="var(--pink)"
            {...line}
          />
          <text {...display} x="48" y="-28" fontSize="17">
            42
          </text>
        </Fan>
        {/* megaphone */}
        <Fan
          x={556}
          y={172}
          skin="#F0C19B"
          shirt="var(--cyan)"
          hair="cap"
          left={[-54, 20, -48, -34]}
          right={[50, 66, 30, 22]}
          bob={0.1}
          prop={
            <>
              <path d="M12 10L54 -10V40L12 22Z" fill="var(--acid)" {...line} />
              <ellipse cx="54" cy="15" rx="8" ry="25" fill="var(--pink)" {...line} />
              <path className={s.sound} d="M70 2L82 -5M73 15H87M70 28L82 35" fill="none" {...line} strokeWidth="4" />
            </>
          }
        />
        {/* the big sign */}
        <Fan
          x={720}
          y={170}
          skin="#6F4329"
          shirt="var(--pink)"
          hair="curly"
          hairColor="#120C08"
          left={[-62, 16, -62, -46]}
          right={[62, 16, 62, -46]}
          prop={<Sign lines={[`GO ${name}!`]} fill="var(--acid)" w={188} tilt={2} />}
          bob={0.55}
        />
        {/* cowbell */}
        <Fan
          x={884}
          y={172}
          skin="#EDB48A"
          shirt="var(--white)"
          hair="long"
          hairColor="#C98A2B"
          left={[-52, 72, -30, 88]}
          right={[54, 16, 46, -34]}
          bob={0.3}
        >
          <g className={s.ring}>
            <path d="M40 -44V-54H52V-44" fill="none" {...line} strokeWidth="4" />
            <path d="M34 -44H58L68 -84H24Z" fill="var(--runner-gold)" {...line} />
            <circle cx="46" cy="-87" r="6" fill={ink} />
            <path d="M12 -78L2 -84M10 -60H-2M80 -78L90 -84M82 -60H94" {...line} strokeWidth="4" />
          </g>
        </Fan>
        {/* filming it for X */}
        <Fan
          x={1034}
          y={164}
          skin="#A86D45"
          shirt="var(--blue)"
          hair="short"
          left={[-58, 40, -30, 34]}
          right={[58, 40, 30, 34]}
          bob={0.8}
          prop={
            <>
              <rect x="-33" y="32" width="66" height="38" rx="6" fill={ink} {...line} />
              <rect x="-27" y="37" width="54" height="28" rx="2" fill="var(--cyan)" />
              <path d="M-27 60H27V65H-27Z" fill="var(--arena-road)" />
              <circle cx="20" cy="43" r="4" fill="#E5122F" />
              <path d="M-3 46V58L8 52Z" fill={ink} />
            </>
          }
        />
        {/* sign */}
        <Fan
          x={1158}
          y={174}
          skin="#D79B6C"
          shirt="var(--acid)"
          hair="bun"
          hairColor="#20140C"
          left={[-54, 18, -50, -46]}
          right={[54, 18, 50, -46]}
          prop={<Sign lines={["ALMOST", "THERE"]} fill="var(--pink)" w={128} tilt={3} />}
          bob={0.15}
        />
        {/* flag */}
        <Fan
          x={1292}
          y={166}
          skin="#F2C9A5"
          shirt="var(--pink)"
          hair="curly"
          hairColor="#8A3B1E"
          left={[-54, 20, -44, -30]}
          right={[54, 60, 34, 88]}
          bob={0.6}
          prop={
            <>
              <path d="M-44 10V-106" {...line} strokeWidth="5" />
              <path d="M-44 -106C-24 -118 -8 -94 18 -104V-62C-8 -52 -24 -76 -44 -64Z" fill="var(--cyan)" {...line} />
            </>
          }
        />

        {/* barriers */}
        {Array.from({ length: 8 }, (_, i) => {
          const x = i * 180;
          return (
            <g key={x}>
              <path
                d={Array.from({ length: 13 }, (_, k) => `M${x + 12 + k * 13} 232V284`).join("")}
                stroke="var(--arena-steel)"
                strokeWidth="3"
              />
              <rect x={x + 5} y="228" width="170" height="60" rx="7" fill="none" stroke={ink} strokeWidth="9" />
              <rect
                x={x + 5}
                y="228"
                width="170"
                height="60"
                rx="7"
                fill="none"
                stroke="var(--arena-post)"
                strokeWidth="4"
              />
              {i % 2 === 1 && (
                <>
                  <rect x={x + 14} y="240" width="152" height="36" fill={FLAGS[(i >> 1) % 2 ? 3 : 0]} {...line} />
                  <text {...display} x={x + 90} y="266" fontSize="22">
                    {(i >> 1) % 2 ? "GO GO GO" : "CHEER!"}
                  </text>
                </>
              )}
            </g>
          );
        })}
        {/* a drum hung on the barrier */}
        <g transform="translate(404 250)">
          <circle r="33" fill="var(--blue)" {...line} />
          <circle r="25" fill="var(--white)" {...line} />
          <path d="M-5 -13L9 -13L3 -3H11L-7 15L-2 2H-10Z" fill="var(--pink)" {...line} strokeWidth="2.5" />
        </g>
        {/* the road, chalked */}
        <path d="M0 290H1440V330H0Z" fill={ink} />
        <path d="M0 310H520M930 310H1440" stroke="var(--paper)" strokeWidth="4" strokeDasharray="44 36" />
        <text
          x="724"
          y="320"
          textAnchor="middle"
          fontFamily="var(--font-marker)"
          fontSize="27"
          letterSpacing="3"
          fill="var(--paper)"
        >
          RUN {name} RUN!
        </text>
      </svg>
    </div>
  );
}
