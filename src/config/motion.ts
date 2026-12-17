/** Every animation tunable in one place. Durations are ms, distances px. */
export const motion = {
  intro: {
    duration: 2100,
    startDelay: 150,
    /** exponent of the ease-out on the run-in; higher = more of the slowing down happens at the end */
    easePower: 2.2,
    /** x start, in runner scale units left of the viewport */
    startOffset: 3,
    /** ground covered per running cycle (two steps), in scale units: the feet match the speed, so they don't slide */
    stride: 4.4,
    /** fractions of the intro timeline: sprint, then brake to a stop */
    phases: { runEnd: 0.6, brakeEnd: 0.92 },
    /** letters reveal once the runner's toe (this many scale units ahead of center) passes 25% into them */
    revealLead: 0.55,
    failsafe: 5000,
    /** the name is hidden from first paint while the engine loads; past this it shows without the run-in */
    waitFor: 4000,
  },
  /** an opened project bib: flies from the row to the centre, grows to fit and flips to its back */
  bibSpotlight: {
    duration: 650,
    easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
    /** never larger than this */
    maxScale: 1.6,
    /** share of the screen's height (or width) the bib may fill */
    fill: 0.88,
  },
  stunt: {
    toRail: 1250,
    toHero: 1000,
    /** multiplier applied when the visitor keeps scrolling during the stunt */
    fastForward: 2.2,
    /** fractions of the stunt: crouch, then the leap */
    crouchEnd: 0.15,
    leapEnd: 0.5,
    arcHeight: 0.14,
    /** never let the top of the runner get closer than this to the viewport top */
    topClearance: 80,
  },
  glide: {
    toProjects: 850,
    /** scroll-to-top duration = distance / pxPerMs, clamped */
    homePxPerMs: 4,
    homeMin: 650,
    homeMax: 1500,
    /** touch swipe distance that counts as intent */
    touchIntent: 10,
  },
  runner: {
    /** px per scale unit in the hero: clamp(width * vw, min, max) */
    hero: { vw: 0.054, min: 42, max: 76 },
    /** phones: the smaller of width * vw and height * vh, so a tall phone gets a bigger runner and a short one fits */
    heroMobile: { vw: 0.13, vh: 0.06, min: 30, max: 60 },
    rail: { desktop: 21, mobile: 16 },
    height: 3.55,
    springs: { run: 1500, brake: 150, stance: 170, stunt: 200, rail: 420 },
    /** running cycles per second on the rail: a jog when the page scrolls slowly, a sprint when it flies */
    cadence: { jog: 1.5, sprint: 3 },
    /**
     * Pointer follow, kept calm: pupils ease over at eyeRate (1/s) and only reach the rim once the pointer is
     * eyeReach px away; the head eases slower (headRate) and tips at most `pitch` rad. It only starts after the
     * visitor moves the pointer while he is standing (or near the rail runner, within railRadius px).
     */
    look: { pitch: 0.26, eyeRate: 5, eyeReach: 320, headRate: 2.8, railRadius: 260 },
    nodPeriod: 280,
    /** standing head: a slight tilt toward his right shoulder (screen left) with a small idle nod around it */
    stanceHead: { tilt: 0.07, nod: 0.025 },
    /** facing us, the hips read wider: hip spacing × (1 + hipSpread) */
    hipSpread: 0.75,
    /** how fast the shoes settle onto the ground after a landing (1/s) */
    plantRate: 12,
    /** px per rig unit below which fine detail (laces, pins, creases) is left out */
    detailFrom: 26,
  },
  rail: {
    /** top and bottom insets as fractions of the viewport */
    top: 0.1,
    bottom: 0.14,
    snapWithin: 0.03,
    keyStep: 0.15,
    /** always shown past this progress (the finish) */
    backToStartFrom: 0.96,
    /** shown while scrolling up once past this progress */
    backToStartOnUpFrom: 0.12,
    hintFor: 9000,
  },
  watches: {
    /** base spin (deg/s) each stopwatch hand gets when the Stack section rolls into view */
    entryKick: 720,
    /** extra deg/s per px/ms of scroll speed at entry, capped */
    speedBoost: 260,
    speedBoostMax: 900,
    /** exponential friction per second; higher stops sooner (~2s coast at 1.6) */
    friction: 1.6,
    stopBelow: 4,
    /** ms between watches, so the rows ripple */
    stagger: 22,
    /** ±fraction of random variation per hand */
    jitter: 0.3,
    hoverKick: 540,
    /** swiping a row (phones) turns its hands by the distance travelled; this fraction of that speed coasts on */
    rollCoast: 0.35,
    /** inside once this fraction of the viewport into view, from the bottom or top edge */
    enterAt: 0.15,
    /** no hand spins faster than this (deg/s), however much it's flicked */
    maxSpin: 3600,
  },
  bibs: {
    /** inside once this fraction of the viewport into view, from the bottom or top edge */
    enterAt: 0.35,
    /** a bib counts as visible when at least this much of its width is on screen */
    visibleFraction: 0.6,
    delay: 250,
    hold: 850,
    /** which visible bib nudges (0-based): floor(visible / 2) - 1, never below the first → 6 visible = 3rd, 5 = 2nd */
    pick: (visible: number) => Math.max(0, Math.floor(visible / 2) - 1),
  },
  stamps: {
    /** inside once this fraction of the viewport into view, from the bottom or top edge */
    enterAt: 0.25,
    /** narrow screens (single-column rows, the stamp under the text): pressed as soon as it's clearly on screen */
    enterAtNarrow: 0.08,
    narrowBelow: 860,
    delay: 150,
    /** stamps arriving together are pressed one after another, this far apart; one arriving alone isn't held back */
    stagger: 220,
    /** incoming-stamp animation length, ms (passed to CSS as --stamp-ms) */
    duration: 650,
    /** fraction of the animation where the stamp touches paper (the 60% keyframe in stamp-in) */
    impactAt: 0.6,
    /** the row's damped wobble on impact */
    thud: { distance: 1.6, rotate: 0.15, duration: 380 },
    /** faint ink ring spreading from the stamp on impact */
    ripple: { scale: 1.35, duration: 520 },
  },
  holo: {
    /** inside once this fraction of the viewport into view, from the bottom or top edge */
    enterAt: 0.12,
    /** ms between cards in the shimmer wave */
    stagger: 110,
    /** one foil sweep, ms (passed to CSS as --shine-ms) */
    duration: 1000,
  },
  binder: {
    /** narrow screens: a page turn, ms (passed to CSS as --flip-ms) */
    flip: 700,
    /** dragging a page by its corner: a full turn takes this share of the page's height */
    dragSpan: 0.8,
    /** let go past this share of the turn and the page finishes turning; earlier, it falls back */
    turnAt: 0.4,
    /**
     * the binder hint (once per page load): once the open page's corner is fully on screen and `enterAt` of the
     * viewport up from the bottom, after `delay` ms the page lifts `peel` of a turn and settles (`peels` times, `peelMs`
     * each) beside a "drag to flip" note that shows for `showFor` ms or until the first turn
     */
    hint: { delay: 500, peel: 0.15, peelMs: 900, peels: 1, showFor: 4500, enterAt: 0.1 },
  },
  arena: {
    /** inside once this fraction of the viewport into view, from the bottom or top edge */
    enterAt: 0.2,
    /** the big shoe swings in and comes to rest beside the board */
    lean: { delay: 150, duration: 700 },
    /** the "let's build" sticker slaps onto the board's edge */
    sticker: { delay: 600, duration: 460 },
  },
  speedLines: { threshold: 5, whoosh: 16, maxPerFrame: 3, life: 0.26 },
  /** chance per frame of a dust puff while braking */
  brake: { dust: 0.7 },
  celebration: {
    confetti: 90,
    bannerFor: 2400,
    cheerFor: 1800,
    fireworksEvery: 260,
    /**
     * landscape: course clear fires at this rail progress (1 = the finish anchor: the last section's top, or the
     * page bottom when that section is shorter than the screen) and re-arms below resetBelow
     */
    triggerAt: 0.995,
    resetBelow: 0.9,
    /**
     * portrait screens: course clear fires at the finish's banner point instead, like every other checkpoint banner,
     * and re-arms once the visitor is this fraction of the viewport back above it
     */
    portraitReset: 0.1,
  },
  banner: {
    showFor: 1300,
    /**
     * the checkpoint banner fires this fraction of the viewport before a section's top reaches the viewport top
     * (scrolling down). Only the banner is early; dots, "current" and the URL hash use the exact section top.
     * Picked by screen shape: portrait screens (phones, upright tablets) get more, because on a tall narrow screen
     * a heading has already crossed most of the screen by then.
     */
    lead: { landscape: 0.15, portrait: 0.35 },
  },
  lenis: { lerp: 0.1, wheelMultiplier: 1 },
} as const;
