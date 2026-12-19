import Lenis from "lenis";
import { motion } from "@/config/motion";
import { colors, layout } from "@/config/theme";
import { labels } from "@/config/sections";
import { clamp, damp, easeInOut as ease, lerp, rnd } from "./math";
import { createPoseSpring, mix, POSES, run, type Pose } from "./poses";
import { createRunner } from "./runnerRig";
import { createFx } from "./fx";
import { createRail } from "./rail";
import { createStunt } from "./stunt";
import type { RideContext, RideElements } from "./types";

const flag = (el: Element, name: string, on: boolean) => {
  const e = el as HTMLElement;
  // the frame loop calls this for every checkpoint every frame: writing an unchanged attribute still invalidates style
  if ((e.dataset[name] !== undefined) === on) return;
  if (on) e.dataset[name] = "";
  else delete e.dataset[name];
};

/** the frame loop writes the same values most frames; each helper skips a write that would change nothing */
const written = new WeakMap<object, Record<string, string>>();
const memo = (el: object, key: string, v: string) => {
  let m = written.get(el);
  if (!m) written.set(el, (m = {}));
  if (m[key] === v) return false;
  m[key] = v;
  return true;
};
const setStyle = (el: HTMLElement, prop: string, v: string) =>
  memo(el, "s:" + prop, v) && el.style.setProperty(prop, v);
const setAttr = (el: Element, name: string, v: string) => memo(el, "a:" + name, v) && el.setAttribute(name, v);
const setText = (el: Node, v: string) => memo(el, "t", v) && (el.textContent = v);

/** where the visitor was when they left this page (NavMemory saves it); null on a fresh visit and on a reload, which both begin at the start line */
function readResume(): number | null {
  try {
    const nav = (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined)?.type;
    const flag = sessionStorage.getItem("home-restore");
    const y = sessionStorage.getItem("home-y");
    sessionStorage.setItem("home-restore", "0");
    if (nav === "reload") return null;
    if (y !== null && (flag === "1" || nav === "back_forward")) return Math.max(0, Number(y) || 0);
  } catch {
    /* storage blocked: no restore */
  }
  return null;
}

/** phones: how far up from the bottom of the screen the back-to-start button reaches, in px (.toTop in the CSS) */
const TO_TOP_REACH = 150;

/** how wide the road is drawn (.track in the CSS); the runner stands on its edge */
const ROAD = { desktop: 14, phone: 8 };

/** Boots the whole ride. Returns a cleanup function. */
export function startRide(els: RideElements): () => void {
  const root = document.documentElement;
  // we place the scroll ourselves on back/forward (see "resume" below); the browser would do it too early
  if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const runner = createRunner(els.runner);

  const ctx: RideContext = { els, lenis: null, simple: reduce, reduce, root };
  const fx = createFx(els.fxCanvas);
  const rail = createRail(ctx);

  /* ---------- intro: sprint in, reveal the name, brake at the start line ---------- */
  const I = motion.intro;
  const revealRoot = document.querySelector<HTMLElement>("[data-reveal-root]");
  const letters = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
  const dock = document.querySelector<HTMLElement>("[data-dock]");
  const intro = { start: Infinity, running: false };
  const revealAll = () => letters.forEach((l) => flag(l, "on", true));
  /** back to the server-rendered markup: no intro state, every letter visible */
  const resetReveal = () => {
    if (revealRoot) delete revealRoot.dataset.intro;
    letters.forEach((l) => flag(l, "on", false));
  };
  // start clean: a previous run (React StrictMode mounts twice in dev) may have left letters revealed
  resetReveal();
  // the boot script hid the name before first paint; take over (same task, so no frame shows it), or, if it
  // already gave up waiting and showed the name, skip the intro rather than hide it again
  const late = root.dataset.introLate !== undefined;
  const navType = (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined)?.type;
  const isReload = navType === "reload" || root.dataset.reloaded !== undefined;
  delete root.dataset.introWait;
  delete root.dataset.reloaded;
  const resume = readResume();
  // opened on a checkpoint (#projects…): skip the intro and start on the rail
  const deepLink = rail.cps.slice(1).find((c) => c.id === decodeURIComponent(window.location.hash.slice(1)));
  let failsafe = 0;
  if (deepLink || late || resume != null) revealAll();
  else if (!ctx.simple && revealRoot) {
    revealRoot.dataset.intro = "pre";
    intro.running = true;
    document.fonts.ready.then(() => {
      intro.start = performance.now() + I.startDelay;
    });
    failsafe = window.setTimeout(revealAll, I.failsafe);
  }
  const finishIntro = () => {
    if (intro.running) intro.start = performance.now() - I.duration;
  };

  const stunt = createStunt(ctx, rail, { finishIntro });

  /* ---------- smooth scroll ---------- */
  // Lenis adds non-passive touch listeners to the window, which stalls native scrolling on iOS; touch phones scroll natively
  const touchPhone = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
  if (!reduce && !touchPhone) {
    ctx.lenis = new Lenis({
      autoRaf: false,
      lerp: motion.lenis.lerp,
      wheelMultiplier: motion.lenis.wheelMultiplier,
      virtualScroll: (d) => stunt.onVirtualScroll(d),
    });
  }

  /* ---------- URL hash follows the checkpoint; links restore it ----------
   * A fresh load of a #checkpoint link jumps to the anchor before first paint and the engine only switches to rail
   * mode. A reload drops the hash and begins at the top (bootScript.ts). */
  let hashId: string | null = null,
    hashReady = !deepLink && resume == null;
  const writeHash = (id: string) => {
    if (id === hashId) return;
    hashId = id;
    const url = window.location.pathname + window.location.search + (id === rail.cps[0].id ? "" : `#${id}`);
    window.history.replaceState(window.history.state, "", url);
  };
  /* Back/forward comes back to exactly where the visitor was (saved by NavMemory). The browser can't do it
   * itself on this page: it restores before the fonts and images settle, so it lands in the wrong place on a phone.
   * We place the scroll ourselves and re-check it as the page settles, until the visitor touches it. */
  const landTimers: number[] = [];
  let touched = false;
  const touch = () => (touched = true);
  const touchEvents = ["wheel", "touchstart", "keydown", "pointerdown"];
  const placeAt = (top: number) => {
    if (ctx.lenis) ctx.lenis.scrollTo(top, { immediate: true, force: true });
    else window.scrollTo({ top, behavior: "instant" });
  };
  if (deepLink || resume != null) {
    const railTop = rail.cps[1]?.top ?? window.innerHeight;
    if (deepLink || (resume as number) >= railTop - 40) stunt.jumpToRail();
    hashId = deepLink?.id ?? null;
    let landed = false;
    if (resume != null) touchEvents.forEach((t) => window.addEventListener(t, touch, { once: true, passive: true }));
    const land = () => {
      rail.measure();
      if (resume != null) {
        if (!touched && Math.abs(window.scrollY - resume) > 2) placeAt(resume);
      } else if (window.scrollY <= 1 && deepLink) {
        // browser already placed us (native #hash jump); otherwise place ourselves
        placeAt(deepLink.top);
      }
      hashReady = true;
      if (landed) return;
      landed = true;
      lastBanner = bannerIndex(window.scrollY);
      // on a direct link, greet the section we landed in (the finish has its own celebration)
      const i = rail.cps.indexOf(rail.current(rail.progress()));
      if (resume == null && i > 0 && i < rail.cps.length - 1) showBanner(i);
    };
    requestAnimationFrame(land);
    document.fonts.ready.then(land);
    if (resume != null) [250, 700, 1500].forEach((ms) => landTimers.push(window.setTimeout(land, ms)));
  } else if (isReload) {
    // iOS Safari often restores the pre-reload scroll position after <head> (on layout, pageshow or load),
    // ignoring bootScript's scrollTo(0, 0). Re-pin to the start line until the visitor touches the page.
    touchEvents.forEach((t) => window.addEventListener(t, touch, { once: true, passive: true }));
    const resetTop = () => {
      if (!touched && window.scrollY > 1) placeAt(0);
    };
    placeAt(0);
    requestAnimationFrame(resetTop);
    document.fonts.ready.then(resetTop);
    window.addEventListener("pageshow", resetTop, { once: true });
    [50, 150, 350].forEach((ms) => landTimers.push(window.setTimeout(resetTop, ms)));
  }
  const onHashChange = () => stunt.navigate(decodeURIComponent(window.location.hash.slice(1)) || rail.cps[0].id);
  window.addEventListener("hashchange", onHashChange);

  /* ---------- pointer for the runner's eyes ----------
   * He only starts following it once it moves while he can look (standing after the intro, or on the rail): the
   * intro and the stunt disarm it, so he looks ahead until the visitor moves the pointer again. */
  const mouse = { x: 0, y: 0, on: false, armed: false };
  let lookable = false;
  const onPointer = (e: PointerEvent) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.on = true;
    if (lookable) mouse.armed = true;
  };
  const onLeave = () => {
    mouse.on = false;
  };
  window.addEventListener("pointermove", onPointer, { passive: true });
  document.addEventListener("pointerleave", onLeave);

  /* ---------- banners + course clear ---------- */
  let bannerTimer = 0,
    celebrated = false,
    cheerUntil = 0;
  const cpNo = (i: number) => `${labels.checkpoint.toUpperCase()} #${String(i).padStart(2, "0")}`;
  function showBanner(i: number) {
    if (reduce) return;
    els.bannerNo.textContent = cpNo(i);
    els.bannerName.textContent = rail.cps[i].alias.toUpperCase();
    flag(els.banner, "show", true);
    clearTimeout(bannerTimer);
    bannerTimer = window.setTimeout(() => flag(els.banner, "show", false), motion.banner.showFor);
  }
  function celebrate() {
    celebrated = true;
    const last = rail.cps.length - 1,
      fin = rail.cps[last];
    flag(fin.li, "party", false);
    void fin.li.offsetWidth;
    flag(fin.li, "party", true);
    window.setTimeout(() => flag(fin.li, "party", false), motion.celebration.bannerFor);
    els.bannerNo.textContent = `${cpNo(last)} · ${fin.alias.toUpperCase()}`;
    els.bannerName.textContent = labels.finishBanner.toUpperCase();
    flag(els.banner, "clear", true);
    flag(els.banner, "show", true);
    clearTimeout(bannerTimer);
    bannerTimer = window.setTimeout(() => {
      flag(els.banner, "show", false);
      window.setTimeout(() => flag(els.banner, "clear", false), 300);
    }, motion.celebration.bannerFor);
    runner.award();
    if (reduce) return;
    cheerUntil = performance.now() + motion.celebration.cheerFor;
    const r = fin.li.querySelector(".dot, [data-dot]")?.getBoundingClientRect() ?? fin.li.getBoundingClientRect();
    fx.confetti(r.left + r.width / 2, r.top + r.height / 2, motion.celebration.confetti);
    const W = window.innerWidth,
      H = window.innerHeight;
    [
      [0.3, 0.3],
      [0.55, 0.2],
      [0.78, 0.34],
      [0.42, 0.45],
    ].forEach(([x, y], i) =>
      window.setTimeout(() => fx.firework(W * x, H * y), 120 + i * motion.celebration.fireworksEvery),
    );
  }
  const onToTop = () => {
    rail.state.used = true;
    if (ctx.simple) rail.goTo(0);
    else stunt.goHome();
  };
  els.toTop.addEventListener("click", onToTop);

  /* ---------- resize ---------- */
  /** the contact form's span on the page: on phones the back-to-start button would sit on its fields */
  const form = document.querySelector("#contact form");
  const formAt = { top: Infinity, bottom: Infinity };
  const measureForm = () => {
    if (!form) return;
    const r = form.getBoundingClientRect();
    formAt.top = r.top + window.scrollY;
    formAt.bottom = r.bottom + window.scrollY;
  };
  const onResize = () => {
    measureForm();
    // the runner layer and canvas are bottom-pinned on phones (RideLayer.module.css): keep them a window tall
    for (const el of [els.runner, els.fxCanvas]) el.style.setProperty("--ride-h", `${window.innerHeight}px`);
    rail.measure();
    fx.resize();
    ctx.lenis?.resize();
  };
  onResize();
  window.addEventListener("resize", onResize);
  window.addEventListener("load", onResize);
  const measureLater = window.setTimeout(onResize, 800);
  // the page can change height without a resize (fonts landing, the phone bib zoom, form errors, a hot reload);
  // re-measure then too, or the rail's page length goes stale and the end stops short of 100%
  let remeasure = 0;
  const pageSize = new ResizeObserver(() => {
    cancelAnimationFrame(remeasure);
    remeasure = requestAnimationFrame(() => {
      rail.measure();
      measureForm();
      ctx.lenis?.resize();
    });
  });
  pageSize.observe(document.body);

  /* ---------- per-frame state ---------- */
  const spring = createPoseSpring();
  const S = motion.runner;
  let raf = 0,
    last = performance.now(),
    prevY = window.scrollY,
    vel = 0,
    face = 0,
    faceDir = 1,
    plant = 1,
    /** 0 waiting … 1 running, the running cycle (rad) and the last footfall of the sprint in */
    going = 0,
    stride = 0,
    footfall = -1,
    dragW = 0,
    hintAt = 0;
  let pr = rail.progress(),
    lastBanner = 0;
  /** last checkpoint whose banner point (section top minus motion.banner.lead of the viewport) is at or above y */
  const bannerIndex = (y: number) => {
    const L = motion.banner.lead;
    const early = window.innerHeight * (window.innerHeight > window.innerWidth ? L.portrait : L.landscape);
    let idx = 0;
    rail.cps.forEach((c, k) => {
      if (k > 0 && y >= c.top - early - 1) idx = k;
    });
    return idx;
  };

  /* When nothing is moving the frame loop drops to ~30fps (~20fps on a touch phone): the runner's idle nod is the only
   * animation then, and every full frame costs style, paint and a compositor commit on a phone. Any scroll, touch,
   * stunt, particle or drag wakes it straight back up to every frame. */
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const idleGap = coarse ? 50 : 33;
  let lastMove = 0;
  function frame(now: number) {
    ctx.lenis?.raf(now);
    const yNow = ctx.lenis?.scroll ?? window.scrollY;
    if (Math.abs(yNow - prevY) > 0.3 || ctx.lenis?.isScrolling) lastMove = now;
    const idle =
      now - lastMove > 400 &&
      !intro.running &&
      !fx.active() &&
      !rail.state.drag &&
      !rail.state.jump &&
      !stunt.state.locked &&
      (stunt.state.mode === "hero" || stunt.state.mode === "rail") &&
      now > cheerUntil &&
      !(mouse.on && mouse.armed);
    if (idle && now - last < idleGap) {
      raf = requestAnimationFrame(frame);
      return;
    }
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;

    const w = window.innerWidth,
      h = window.innerHeight,
      small = w <= layout.mobileBreakpoint;
    const y = ctx.lenis?.scroll ?? window.scrollY;
    const dy = y - prevY;
    prevY = y;
    const dyN = ctx.lenis ? ctx.lenis.velocity : (dy * (1 / 60)) / dt;
    vel = lerp(vel, dyN, damp(10, dt));
    if (Math.abs(dy) > 0.5) faceDir = dy > 0 ? 1 : -1;

    const p = rail.progress();
    const ts = stunt.update(dt);
    pr = reduce ? p : lerp(pr, p, damp(16, dt));
    const cur = rail.current(p),
      curI = rail.cps.indexOf(cur),
      lastI = rail.cps.length - 1;
    const bI = bannerIndex(y);
    // a jump (link, rail dot, key) greets only where it lands, not every checkpoint it passes
    const jump = rail.state.jump;
    if (jump && (Math.abs(y - jump.top) < 2 || now > jump.until)) rail.state.jump = null;
    const dest = rail.state.jump ? bannerIndex(rail.state.jump.top) : -1;
    if (bI > lastBanner && dy > 0 && ts >= 0.99 && bI > 0 && bI < lastI && (dest < 0 || bI === dest)) showBanner(bI);
    lastBanner = bI;
    if (hashReady && !rail.state.drag) writeHash(ts >= 0.99 || curI > 0 ? cur.id : rail.cps[0].id);
    // course clear: on portrait screens at the finish's banner point (like the other banners), else on arriving at
    // the finish anchor (100% on the rail: the last section's top, or the page bottom when that section is short)
    const C = motion.celebration,
      portrait = h > w;
    const atFinish = portrait ? bI === lastI : p >= C.triggerAt;
    const awayFromFinish = portrait ? bannerIndex(y + h * C.portraitReset) < lastI : p < C.resetBelow;
    if (!celebrated && atFinish && ts >= 0.99) celebrate();
    if (celebrated && awayFromFinish) celebrated = false;

    /* rail UI */
    const { geo } = rail;
    const railOn = clamp((ts - 0.7) / 0.25);
    setStyle(els.rail, "opacity", String(railOn));
    const live = railOn > 0.9;
    flag(els.rail, "live", live);
    flag(els.thumb, "live", live);
    setStyle(els.fill, "--fill", (pr * geo.length).toFixed(1) + "px");
    const pct = Math.round(p * 100);
    const km = `${labels.km} ${(p * labels.raceKm).toFixed(1)}`;
    setText(els.km, km);
    setAttr(els.thumb, "aria-valuenow", String(pct));
    setAttr(els.thumb, "aria-valuetext", `${cur.title}, ${km}`);
    rail.cps.forEach((c) => {
      flag(c.li, "hit", p >= c.p - 0.003);
      flag(c.li, "cur", c === cur);
    });
    const scrollingUp = faceDir < 0 && p > motion.rail.backToStartOnUpFrom;
    const low = y + h;
    const overForm = small && low > formAt.top && low - TO_TOP_REACH < formAt.bottom;
    flag(
      els.toTop,
      "show",
      ts >= 0.99 && !stunt.state.locked && !overForm && (p > motion.rail.backToStartFrom || scrollingUp),
    );
    // the runner's spot on the rail. Desktop: running down the road on the right, body sideways.
    // Phones (flat): running along the bottom, upright on the line.
    const flat = geo.flat;
    if (flat) rail.track();
    const { x: railX, y: railY } = rail.at(pr);

    const Sr = small ? S.rail.mobile : S.rail.desktop;
    const runnerLen = S.height * Sr;
    const T = els.thumb;
    if (flat) {
      setStyle(T, "transform", `translate(${(railX - 22).toFixed(1)}px, ${(railY - runnerLen - 10).toFixed(1)}px)`);
      setStyle(T, "width", "44px");
      setStyle(T, "height", (runnerLen + 18).toFixed(1) + "px");
    } else {
      setStyle(T, "transform", `translate(${(railX - 10).toFixed(1)}px, ${(railY - 28).toFixed(1)}px)`);
      setStyle(T, "width", (runnerLen + 26).toFixed(1) + "px");
      setStyle(T, "height", "");
    }
    const drag = rail.state.drag;
    const showBubble = !!drag || els.thumb.matches(":hover") || document.activeElement === els.thumb;
    flag(els.bubble, "show", live && showBubble);
    if (showBubble) {
      setText(els.bubble, `${cur.title} · ${km}`);
      const bw = els.bubble.offsetWidth;
      setStyle(
        els.bubble,
        "transform",
        flat
          ? `translate(${clamp(railX - bw / 2, 8, w - bw - 8).toFixed(1)}px, ${(railY - runnerLen - 40).toFixed(1)}px)`
          : `translate(${(railX - bw - 22).toFixed(1)}px, ${(railY - 13).toFixed(1)}px)`,
      );
    }
    if (live && !hintAt) hintAt = now;
    // near the end the hint would land on the readout and the back-to-start button
    flag(els.hint, "show", live && !rail.state.used && now - hintAt < motion.rail.hintFor && !small && pr < 0.85);
    setStyle(
      els.hint,
      "transform",
      `translate(${(railX + 20).toFixed(1)}px, ${(railY + 30).toFixed(1)}px) rotate(-6deg)`,
    );

    /* speed lines */
    const SL = motion.speedLines;
    if (!reduce && ts >= 1 && Math.abs(vel) > SL.threshold) {
      const sp = Math.abs(vel),
        dir = Math.sign(vel);
      const n = Math.min(SL.maxPerFrame, Math.floor(sp / 7));
      const axis = flat ? "x" : "y";
      for (let i = 0; i < n; i++) {
        const pink = Math.random() < 0.3;
        fx.streak(
          flat ? railX + rnd(-10, 10) : rnd(railX + 6, railX + runnerLen),
          flat ? rnd(railY - runnerLen, railY - 6) : railY + rnd(-10, 10),
          clamp(sp * 4, 24, 150),
          dir,
          pink ? colors.pink : colors.ink,
          pink ? 3 : 2,
          SL.life,
          false,
          axis,
        );
      }
      if (sp > SL.whoosh && Math.random() < 0.6) {
        if (flat) {
          fx.streak(rnd(0, w), railY + rnd(8, 16), rnd(80, 200), dir, colors.ink, 1.5, 0.35, true, axis);
          fx.streak(rnd(0, w), railY - runnerLen - rnd(10, 30), rnd(80, 200), dir, colors.ink, 1.5, 0.35, true, axis);
        } else {
          fx.streak(rnd(railX - 60, railX - 18), rnd(0, h), rnd(80, 260), dir, colors.ink, 1.5, 0.35, true, axis);
          fx.streak(rnd(w - 16, w - 4), rnd(0, h), rnd(80, 260), dir, colors.ink, 1.5, 0.35, true, axis);
        }
      }
    }

    /* runner */
    if (dock) {
      const hs = small ? S.heroMobile : S.hero;
      const Sh = clamp(Math.min(w * hs.vw, "vh" in hs ? h * hs.vh : Infinity), hs.min, hs.max);
      const d = dock.getBoundingClientRect();
      const groundY = d.top;
      let hx = d.left;
      let target: Pose = POSES.stance,
        stiff: number = S.springs.stance,
        plantTo = 1;

      if (intro.running) {
        const k = clamp((now - intro.start) / I.duration);
        hx = lerp(-Sh * I.startOffset, d.left, 1 - Math.pow(1 - k, I.easePower));
        const ph = I.phases;
        if (k < ph.runEnd) {
          const step = (hx + Sh * I.startOffset) / (Sh * I.stride);
          target = run(step * Math.PI * 2, 1 - k);
          plantTo = 0;
          // a little dust at every footfall
          if (Math.floor(step * 2) !== footfall) {
            footfall = Math.floor(step * 2);
            fx.puff(hx - Sh * 0.2, groundY - 4, 1, (Sh / S.hero.max) * 0.5);
          }
        } else if (k < ph.brakeEnd) {
          target = POSES.brake;
          fx.skid(hx - Sh * 0.3, hx + Sh * 0.3, groundY - 3);
          if (Math.random() < motion.brake.dust) fx.puff(hx + rnd(0, 0.5) * Sh, groundY - 6, 1, Sh / S.hero.max);
        }
        stiff = k < ph.runEnd ? S.springs.run : S.springs.brake;
        const front = hx + Sh * I.revealLead;
        // in reading order: each waits for the one before it (on phones the last name hangs under the first, left of its end)
        letters.forEach((l, i) => {
          if (l.dataset.on !== undefined || (i > 0 && letters[i - 1].dataset.on === undefined)) return;
          const r = l.getBoundingClientRect();
          if (front > r.left + r.width * 0.25) flag(l, "on", true);
        });
        if (k >= 1) {
          intro.running = false;
          revealAll();
        }
      } else {
        const H = S.stanceHead;
        target = reduce
          ? { ...POSES.stance, nod: H.tilt }
          : {
              ...POSES.stance,
              nod: H.tilt + Math.sin(now / S.nodPeriod) * H.nod,
              sL: POSES.stance.sL + Math.sin(now / 560) * 0.04,
            };
      }

      // stunt: crouch, one big leap, land running on the road (sideways down the right on desktop, upright on phones)
      const M = motion.stunt;
      const e1 = clamp(ts / M.crouchEnd),
        e2 = clamp((ts - M.crouchEnd) / (1 - M.crouchEnd)),
        ef = ease(e2);
      dragW = lerp(dragW, drag ? 1 : 0, damp(10, dt));
      const speed = clamp(Math.abs(vel) / 40);
      // running while the page moves, waiting on the spot while it doesn't
      going = lerp(going, Math.abs(vel) > 0.4 ? 1 : 0, damp(8, dt));
      stride += dt * going * lerp(S.cadence.jog, S.cadence.sprint, speed) * Math.PI * 2;
      const railPose = mix(mix(POSES.ready, run(stride, speed), reduce ? 0 : going), POSES.grab, dragW);
      if (!reduce && !drag) railPose.nod = Math.sin(now / S.nodPeriod) * 0.05 * (1 - going);
      if (ts >= 1) {
        stiff = going > 0.3 ? S.springs.run : S.springs.rail;
        plantTo = 1 - going;
      }
      if (now < cheerUntil && !drag) {
        Object.assign(railPose, mix(railPose, POSES.cheer, 0.9));
        railPose.lift = Math.abs(Math.sin(now / 130)) * 0.35;
      }
      if (ts > 0.001) {
        if (ts < M.crouchEnd) target = mix(target, POSES.crouch, ease(e1));
        else if (e2 < M.leapEnd) target = mix(POSES.crouch, POSES.leap, ease(Math.min(1, (e2 / M.leapEnd) * 2)));
        else target = mix(POSES.leap, railPose, ease((e2 - M.leapEnd) / (1 - M.leapEnd)));
        if (ts < 1) {
          stiff = S.springs.stunt;
          // the shoes leave the ground through the leap and settle back onto the road
          plantTo =
            ts < M.crouchEnd ? 1 : e2 < M.leapEnd ? 1 - ease(e2 / M.leapEnd) : ease((e2 - M.leapEnd) / (1 - M.leapEnd));
        }
      }

      const scale = lerp(Sh, Sr, ef);
      const x = lerp(hx, flat ? railX : railX + ROAD.desktop / 2, ef);
      let yy = lerp(groundY, flat ? railY - ROAD.phone / 2 : railY, ef) - Math.sin(Math.PI * e2) * h * M.arcHeight;
      const roll = flat ? 0 : ef; // how far he has turned onto his side
      const top = yy - S.height * scale * Math.cos((roll * Math.PI) / 2) * 0.95;
      if (top < M.topClearance) yy += M.topClearance - top;

      // head + eyes follow the pointer (standing at the hero, or on the rail when it is close), once armed
      const standing = ts < 0.12 && !intro.running,
        riding = ts >= 1;
      lookable = !reduce && (standing || riding);
      if (!lookable) mouse.armed = false;
      let follow = mouse.on && mouse.armed && standing;
      if (mouse.on && mouse.armed && riding) {
        const hd = runner.headScreen();
        follow = Math.hypot(mouse.x - hd.x, mouse.y - hd.y) < S.look.railRadius;
      }
      const pitch = runner.look(follow ? mouse.x : null, mouse.y, dt, reduce);
      // the pitch eases back to level by itself, so it applies whenever he can look
      if (standing || riding)
        target = {
          ...target,
          hp: pitch,
          nod: follow ? (standing ? S.stanceHead.tilt * 0.5 : target.nod * 0.3) : target.nod,
        };

      const pz = reduce ? target : spring(target, dt, stiff);
      plant = reduce ? plantTo : lerp(plant, plantTo, damp(S.plantRate, dt));
      runner.apply(pz, plant);
      // scrolling up the rail he turns round to face the way he rides (squashed through edge-on, like a cut-out)
      face = lerp(face, faceDir < 0 && ts >= 1 ? Math.PI : 0, damp(7, dt));
      const lean = ts >= 1 && !reduce ? clamp(vel * 0.003, -0.15, 0.15) : 0;
      runner.place(x, yy, scale, (Math.PI / 2) * roll - lean, Math.cos(face));
    }
    fx.draw(dt);
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    clearTimeout(failsafe);
    clearTimeout(bannerTimer);
    clearTimeout(measureLater);
    pageSize.disconnect();
    cancelAnimationFrame(remeasure);
    window.removeEventListener("pointermove", onPointer);
    document.removeEventListener("pointerleave", onLeave);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("load", onResize);
    window.removeEventListener("hashchange", onHashChange);
    landTimers.forEach(clearTimeout);
    touchEvents.forEach((t) => window.removeEventListener(t, touch));
    els.toTop.removeEventListener("click", onToTop);
    stunt.destroy();
    rail.destroy();
    ctx.lenis?.destroy();
    runner.dispose();
    resetReveal();
  };
}
