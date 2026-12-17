import { motion } from "@/config/motion";
import { clamp, damp, lerp } from "./math";
import type { Pose } from "./poses";
import { RUNNER_SVG } from "./runnerArt";

/** 2D affine [a b c d e f], as in SVG matrix() */
type M = [number, number, number, number, number, number];

/**
 * Rig geometry, tied to the art in runnerArt.ts (100 SVG units = 1 rig unit, y down, +x = where he faces).
 * Bone lengths, joint offsets and the heel and toe points that keep the shoes on the ground.
 */
const RIG = {
  L1: 72,
  L2: 72,
  hipDrop: 5,
  spine: 8,
  torso: 92,
  upper: 55,
  hipX: { f: -9, b: 9 },
  shoulder: { f: [-26, 10], b: [26, 10] },
  neck: [-2, -16],
  /** where a shoe touches the ground: heel and ball of the foot, with the sole's roundness there */
  sole: [
    [-15, 25],
    [35, 23],
  ],
  soleR: 5,
} as const;
/** eye centres and iris rest positions in the head art (pupils travel up to `max` units) */
const EYES = {
  n: { cx: 1.8, cy: 8.6, ix: 3, iy: 9.3, max: 2.6 },
  f: { cx: 22.6, cy: 9.2, ix: 23.6, iy: 9.9, max: 2 },
} as const;

const mul = (m: M, n: M): M => [
  m[0] * n[0] + m[2] * n[1],
  m[1] * n[0] + m[3] * n[1],
  m[0] * n[2] + m[2] * n[3],
  m[1] * n[2] + m[3] * n[3],
  m[0] * n[4] + m[2] * n[5] + m[4],
  m[1] * n[4] + m[3] * n[5] + m[5],
];
const T = (x: number, y: number): M => [1, 0, 0, 1, x, y];
const R = (a: number): M => [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0];
const TR = (x: number, y: number, a: number): M => [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), x, y];
const ap = (m: M, x: number, y: number) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
const mstr = (m: M) => `matrix(${m.map((v) => Math.round(v * 1e4) / 1e4).join(" ")})`;

/**
 * Forward kinematics: pose angles (poses.ts, three.js convention: y up, counter-clockwise) to bone matrices in the
 * side-view plane (SVG: y down, clockwise), so each angle is negated. `plant` (0..1) bends the supporting knee until
 * the other shoe touches too, so neither floats in side view; 0 in the air and while running.
 */
function solve(p: Pose, plant: number) {
  const spread = 1 + motion.runner.hipSpread * p.front;
  const leg = (side: "f" | "b", t: number, k: number) => {
    // the sole stays level with the ground; a relaxed ankle (rL/rR → 1) lets the foot trail the shin instead
    const level = 0.92 * (1 - (side === "f" ? p.rL : p.rR));
    const thigh = TR(RIG.hipX[side] * spread, RIG.hipDrop, -t);
    const shin = mul(thigh, TR(0, RIG.L1, -k));
    return { thigh, shin, foot: mul(shin, TR(0, RIG.L2, (t + k) * level)) };
  };
  const lowest = (m: M) => Math.max(...RIG.sole.map(([x, y]) => ap(m, x, y)[1] + RIG.soleR));
  let lf = leg("f", p.tL, p.kL),
    lb = leg("b", p.tR, p.kR);
  if (plant > 0.001) {
    const rot = R(-p.bodyLean);
    const dep = (l: ReturnType<typeof leg>) => lowest(mul(rot, l.foot));
    const df = dep(lf),
      db = dep(lb),
      front = df > db;
    const side = front ? "f" : "b";
    const t = front ? p.tL : p.tR,
      k0 = front ? p.kL : p.kR,
      target = Math.min(df, db);
    // bisect the knee angle that lifts the deeper shoe to the other one's depth (only ever bends)
    let lo = Math.max(k0 - 1.6, -2.7 - t),
      hi = k0;
    if (dep(leg(side, t, lo)) > target) hi = lo;
    else
      for (let i = 0; i < 18; i++) {
        const mid = (lo + hi) / 2;
        if (dep(leg(side, t, mid)) > target) hi = mid;
        else lo = mid;
      }
    const k = lerp(k0, (lo + hi) / 2, plant);
    if (front) lf = leg("f", t, k);
    else lb = leg("b", t, k);
  }
  // bodyLean pivots on the ground; re-ground on the lowest shoe, then lift (never sink)
  const hips0 = mul(R(-p.bodyLean), T(0, -Math.max(lowest(lf.foot), lowest(lb.foot))));
  const low = Math.max(lowest(mul(hips0, lf.foot)), lowest(mul(hips0, lb.foot)));
  const hips = mul(T(0, -low - Math.max(0, p.lift) * 100), hips0);
  const spine = mul(hips, TR(0, -RIG.spine, p.lean));
  const chest = mul(spine, T(0, -RIG.torso));
  const head = mul(chest, TR(RIG.neck[0], RIG.neck[1], -(p.lean * 0.6 + p.nod + p.hp)));
  const arm = (side: "f" | "b", s: number, e: number) => {
    const up = mul(chest, TR(RIG.shoulder[side][0], RIG.shoulder[side][1], -s));
    return { up, fore: mul(up, TR(0, RIG.upper, -e)) };
  };
  const af = arm("f", p.sL, p.eL),
    ab = arm("b", p.sR, p.eR);
  return {
    hips,
    spine,
    head,
    "thigh-f": mul(hips, lf.thigh),
    "shin-f": mul(hips, lf.shin),
    "foot-f": mul(hips, lf.foot),
    "thigh-b": mul(hips, lb.thigh),
    "shin-b": mul(hips, lb.shin),
    "foot-b": mul(hips, lb.foot),
    "up-f": af.up,
    "fore-f": af.fore,
    "up-b": ab.up,
    "fore-b": ab.fore,
  } as Record<string, M>;
}

/**
 * The runner: layered SVG cut-out art (runnerArt.ts) in the given overlay <svg>, posed per frame. Positions are CSS px
 * in the viewport, `scale` is px per rig unit (motion.runner.hero / rail).
 */
/** setAttribute only when the value changed: this runs every frame, and an identical write still invalidates style */
function attr(el: Element, name: string, v: string) {
  const e = el as unknown as Record<string, string>,
    k = "_" + name;
  if (e[k] === v) return;
  e[k] = v;
  el.setAttribute(name, v);
}

export function createRunner(svg: SVGSVGElement) {
  const S = motion.runner;
  const NS = "http://www.w3.org/2000/svg";
  const g = document.createElementNS(NS, "g");
  g.innerHTML = RUNNER_SVG;
  const runner = g.firstElementChild as SVGGElement;
  // the vest hem is drawn twice: a clipped copy of the torso art sits over the front thigh
  runner.querySelectorAll<SVGElement>("[data-copy]").forEach((slot) => {
    const src = runner.querySelector(`#${slot.dataset.copy}`)!.cloneNode(true) as Element;
    src.removeAttribute("id");
    src.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
    slot.appendChild(src);
  });
  // ids made unique to this mount (clip paths), in case an old instance is still in the document
  const tag = Math.random().toString(36).slice(2, 8);
  runner.querySelectorAll("[id]").forEach((el) => (el.id = `${el.id}-${tag}`));
  runner.querySelectorAll("[clip-path]").forEach((el) => {
    el.setAttribute("clip-path", el.getAttribute("clip-path")!.replace(/#([\w-]+)/, `#$1-${tag}`));
  });
  svg.appendChild(runner);

  const bones = new Map<string, (SVGElement & { _t?: string })[]>();
  runner.querySelectorAll<SVGElement>("[data-bone]").forEach((el) => {
    const k = el.dataset.bone!;
    if (!bones.has(k)) bones.set(k, []);
    bones.get(k)!.push(el);
  });
  const feat = runner.querySelector(".feat")!,
    farEye = runner.querySelector(".far-eye")!,
    spineEl = bones.get("spine")![0] as SVGGraphicsElement,
    headEl = bones.get("head")![0] as SVGGraphicsElement;
  const eyes = [...runner.querySelectorAll<SVGGElement>(".iris")].map((el) => {
    const id = el.dataset.eye as keyof typeof EYES;
    return { el, ref: runner.querySelector<SVGGraphicsElement>(`.eye-${id}`)!, ...EYES[id], x: 0, y: 0 };
  });
  // the bib number flips back when the runner is mirrored, so it still reads 42
  const prints = [...runner.querySelectorAll(".n01")].map((el) => ({ el, t: el.getAttribute("transform")! }));
  let mirrored = false,
    front = 0,
    isFront: boolean | null = null,
    pitch = 0,
    owLast = "",
    detail: boolean | null = null;

  function apply(p: Pose, plant: number) {
    const B = solve(p, plant);
    bones.forEach((els, k) => {
      const s = mstr(B[k]);
      els.forEach((el) => {
        if (el._t !== s) el.setAttribute("transform", (el._t = s));
      });
    });
    // facing us: features slide to the middle of the face, the far eye grows to match it
    front = clamp(p.front);
    const dx = clamp((p.yaw + 0.55) * 4.5, -3.5, 2.5) - 4.6 * front;
    attr(feat, "transform", `translate(${dx.toFixed(2)} 0)`);
    attr(
      farEye,
      "transform",
      `translate(22.6 9.2) scale(${(1 + 0.18 * front).toFixed(3)} ${(1 + 0.05 * front).toFixed(3)}) translate(-22.6 -9.2)`,
    );
    // the near shoe, shorts stripe and far ear swap to their front-facing art halfway through the turn
    if (front > 0.5 !== isFront) runner.classList.toggle("front", (isFront = front > 0.5));
  }

  /** pupils toward a viewport point (null = rest: forward, or at us when facing us); returns the eased head pitch */
  function look(px: number | null, py: number, dt: number, snap: boolean) {
    const L = S.look;
    for (const e of eyes) {
      let tx = (e.cx - e.ix) * front,
        ty = 0;
      const m = px != null ? e.ref.getScreenCTM() : null;
      if (m && px != null) {
        const i = m.inverse();
        const lx = i.a * px + i.c * py + i.e - e.cx,
          ly = i.b * px + i.d * py + i.f - e.cy;
        // reach in screen px, so the pupils travel the same at every size
        const d = Math.hypot(lx, ly) || 1,
          k = Math.min(1, (d * Math.hypot(m.a, m.b)) / L.eyeReach) * e.max;
        tx = e.cx + (lx / d) * k - e.ix;
        ty = e.cy + (ly / d) * k * 0.9 - e.iy;
      }
      const a = snap ? 1 : damp(L.eyeRate, dt);
      e.x = lerp(e.x, tx, a);
      e.y = lerp(e.y, ty, a);
      attr(e.el, "transform", `translate(${e.x.toFixed(2)} ${e.y.toFixed(2)})`);
    }
    let aim = 0;
    const m = px != null ? spineEl.getScreenCTM() : null;
    if (m && px != null) {
      const i = m.inverse();
      const lx = i.a * px + i.c * py + i.e - RIG.neck[0],
        ly = i.b * px + i.d * py + i.f - (RIG.neck[1] - RIG.torso);
      aim = clamp(Math.atan2(-ly - 20, Math.abs(lx) + 60), -L.pitch, L.pitch);
    }
    pitch = snap ? aim : lerp(pitch, aim, damp(L.headRate, dt));
    return pitch;
  }

  /** the face's middle on screen (for "is the pointer near the rail runner") */
  function headScreen() {
    const m = headEl.getScreenCTM();
    return m ? { x: m.a * 16 + m.c * -20 + m.e, y: m.b * 16 + m.d * -20 + m.f } : { x: -1e4, y: -1e4 };
  }

  /**
   * x, y: the ground point under the shoes. roll: screen rotation about the shoes (rad, clockwise; π/2 = sideways,
   * running down the road on the right). facing: 1 = toward +x, -1 = turned around, values between squash the
   * drawing through edge-on.
   */
  function place(x: number, y: number, scale: number, roll: number, facing: number) {
    const k = scale / 100;
    const deg = (a: number) => ((a * 180) / Math.PI).toFixed(3);
    attr(
      runner,
      "transform",
      `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${deg(roll)}) scale(${(facing * k).toFixed(4)} ${k.toFixed(4)})`,
    );
    if (facing < 0 !== mirrored) {
      mirrored = facing < 0;
      prints.forEach(({ el, t }) =>
        el.setAttribute("transform", mirrored ? t.replace(/^(translate\([^)]*\))/, "$1 scale(-1 1)") : t),
      );
    }
    // outlines ~3px at 500px tall, never under 1px; small sizes drop the fine detail (laces, pins, creases)
    const px = Math.max(1, (3 * S.height * scale) / 500);
    const ow = `${(px / k).toFixed(3)}px`;
    if (ow !== owLast) runner.style.setProperty("--ow", (owLast = ow));
    if (scale >= S.detailFrom !== detail) runner.classList.toggle("lod", !(detail = scale >= S.detailFrom));
  }

  /** the finisher medal, earned at the finish line and kept for the rest of the visit */
  const award = () => runner.classList.add("won");

  return { apply, look, headScreen, place, award, dispose: () => runner.remove() };
}

export type Runner = ReturnType<typeof createRunner>;
