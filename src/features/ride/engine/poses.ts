import { lerp } from "./math";

export const POSE_KEYS = [
  "tL",
  "kL",
  "tR",
  "kR",
  "sL",
  "eL",
  "sR",
  "eR",
  "lean",
  "nod",
  "lift",
  "yaw",
  "bodyLean",
  "hy",
  "hp",
  "rL",
  "rR",
  "front",
] as const;
export type PoseKey = (typeof POSE_KEYS)[number];
/**
 * Joint angles in radians. t = thigh, k = knee, s = shoulder, e = elbow, hy/hp = head yaw/pitch.
 * r (0..1): how relaxed the ankle is; 0 keeps the sole level with the ground, 1 lets the foot trail the shin.
 * front (0..1): how far he turns to face the viewer. Only the standing pose uses it; every running pose is the side
 * view.
 */
export type Pose = Record<PoseKey, number>;

export const full = (p: Partial<Pose>): Pose => {
  const o = {} as Pose;
  POSE_KEYS.forEach((k) => (o[k] = p[k] ?? 0));
  return o;
};

export const mix = (a: Pose, b: Pose, t: number): Pose => {
  const o = {} as Pose;
  POSE_KEYS.forEach((k) => (o[k] = lerp(a[k], b[k], t)));
  return o;
};

export const POSES = {
  /** standing at the start line, facing us: legs a little apart, the near shoe toward us, arms loose */
  stance: full({
    tL: 0.1,
    kL: -0.04,
    tR: 0.06,
    kR: -0.03,
    sL: -0.16,
    eL: 0.34,
    sR: 0.24,
    eR: 0.16,
    lean: 0.03,
    yaw: -0.55,
    front: 1,
  }),
  /** pulling up after the sprint: front leg braced, body leaning back */
  brake: full({
    tL: 0.85,
    kL: -0.3,
    tR: 0.1,
    kR: -0.85,
    sL: 1.35,
    eL: 0.7,
    sR: -0.95,
    eR: 0.7,
    lean: -0.05,
    yaw: -1.1,
    bodyLean: 0.24,
  }),
  crouch: full({
    tL: 0.95,
    kL: -1.65,
    tR: 0.85,
    kR: -1.5,
    sL: -1.0,
    eL: 0.25,
    sR: -1.0,
    eR: 0.25,
    lean: 0.6,
    yaw: -0.25,
  }),
  /** the big stride in mid-air */
  leap: full({
    tL: 1.3,
    kL: -0.5,
    tR: -0.85,
    kR: -0.6,
    sL: -1.0,
    eL: 1.2,
    sR: 1.5,
    eR: 1.1,
    lean: 0.25,
    lift: 0.1,
    rL: 0.3,
    rR: 1,
  }),
  /** waiting on the road while the page is still */
  ready: full({ tL: 0.36, kL: -0.5, tR: -0.16, kR: -0.3, sL: -0.5, eL: 1.5, sR: 0.45, eR: 1.6, lean: 0.14 }),
  cheer: full({ tL: 0.35, kL: -0.6, tR: 0.1, kR: -0.3, sL: 2.95, eL: 0.35, sR: 2.6, eR: 0.5, lean: -0.1 }),
  grab: full({
    tL: 0.75,
    kL: -1.3,
    tR: 0.1,
    kR: -1.0,
    sL: 2.95,
    eL: 0.15,
    sR: 2.75,
    eR: 0.15,
    lean: -0.05,
    lift: 0.08,
    rL: 0.5,
    rR: 0.7,
  }),
} satisfies Record<string, Pose>;

/** One leg through a running cycle at eight even steps, from foot strike: [thigh, knee, ankle relax]. */
const STRIDE = [
  [0.5, -0.25, 0],
  [0.15, -0.42, 0],
  [-0.18, -0.28, 0.1],
  [-0.52, -0.34, 0.7],
  [-0.3, -1.35, 0.95],
  [0.25, -1.95, 0.9],
  [0.8, -1.75, 0.6],
  [0.92, -0.85, 0.2],
] as const;
/** Catmull-Rom through STRIDE, so the leg never stops between steps */
const strideAt = (u: number, i: 0 | 1 | 2) => {
  const n = STRIDE.length,
    x = (((u % 1) + 1) % 1) * n,
    k = Math.floor(x),
    f = x - k;
  const [a, b, c, d] = [-1, 0, 1, 2].map((o) => STRIDE[(k + o + n) % n][i]);
  return b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)));
};

/** The running cycle: `ph` in radians (one full turn = two steps), `effort` 0 (jog) … 1 (sprint). */
export const run = (ph: number, effort: number): Pose => {
  const u = ph / (Math.PI * 2),
    reach = 0.95 + 0.2 * effort,
    swing = Math.cos((u - 0.8) * Math.PI * 2);
  const step = (((u * 2) % 1) + 1) % 1;
  const ankle = (v: number) => Math.min(1, Math.max(0, strideAt(v, 2)));
  return full({
    tL: strideAt(u, 0) * reach,
    kL: strideAt(u, 1) * reach,
    rL: ankle(u),
    tR: strideAt(u + 0.5, 0) * reach,
    kR: strideAt(u + 0.5, 1) * reach,
    rR: ankle(u + 0.5),
    // arms swing against the legs, elbows bent
    sL: -0.1 - (0.65 + 0.3 * effort) * swing,
    eL: 1.55 - 0.3 * swing,
    sR: -0.1 + (0.65 + 0.3 * effort) * swing,
    eR: 1.55 + 0.3 * swing,
    lean: 0.16 + 0.16 * effort,
    // both feet are off the ground just before each strike
    lift: step > 0.72 ? (0.07 + 0.06 * effort) * Math.sin(((step - 0.72) / 0.28) * Math.PI) : 0,
  });
};

/** Critically damped spring per joint: smooth, no overshoot, frame-rate independent. */
export function createPoseSpring() {
  const state = new Map<PoseKey, { x: number; v: number }>();
  return (target: Pose, dt: number, k: number): Pose => {
    const c = 2 * Math.sqrt(k),
      out = {} as Pose;
    const n = Math.max(1, Math.ceil(dt / 0.008)),
      h = dt / n;
    POSE_KEYS.forEach((key) => {
      let s = state.get(key);
      if (!s) state.set(key, (s = { x: target[key], v: 0 }));
      for (let i = 0; i < n; i++) {
        s.v += (k * (target[key] - s.x) - c * s.v) * h;
        s.x += s.v * h;
      }
      out[key] = s.x;
    });
    return out;
  };
}
