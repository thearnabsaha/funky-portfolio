"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion } from "@/config/motion";
import { layout } from "@/config/theme";
import { useEnter } from "@/lib/useEnter";

/**
 * The scrollable bib row. On phones the bibs are scaled (zoom) so the screen always ends partway through a bib,
 * a cue that the row scrolls. On every entry, one visible bib (see motion.bibs.pick) plays the hover tilt
 * (lift, hold, settle) as a hint that the bibs are interactive.
 */
export default function BibRow({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLUListElement>(null);

  // phones: pick the scale closest to 1 that leaves part of a bib (within layout.bibRow.peek) at the screen edge
  useEffect(() => {
    const row = ref.current;
    if (!row) return;
    const phone = window.matchMedia(`(max-width: ${layout.mobileBreakpoint}px)`);
    const fit = () => {
      if (!phone.matches) return row.style.removeProperty("--bib-zoom");
      const css = getComputedStyle(row);
      const base = parseFloat(css.getPropertyValue("--bib-w")),
        gap = parseFloat(css.columnGap) || 0;
      const view = row.clientWidth - parseFloat(css.paddingLeft);
      const { peek, zoom } = layout.bibRow;
      let best = 1,
        off = Infinity;
      for (let k = 1; k <= row.children.length; k++) {
        // k whole bibs, a gap after each, then a fraction f of the next: k·(base·s) + k·gap + f·base·s = view
        const at = (f: number) => (view - k * gap) / (base * (k + f));
        const lo = Math.max(zoom.min, at(peek.max)),
          hi = Math.min(zoom.max, at(peek.min));
        if (lo > hi) continue;
        const s = Math.min(hi, Math.max(lo, 1));
        if (Math.abs(s - 1) < off) {
          best = s;
          off = Math.abs(s - 1);
        }
      }
      row.style.setProperty("--bib-zoom", best.toFixed(3));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(row);
    return () => ro.disconnect();
  }, []);

  useEnter(ref, motion.bibs.enterAt, (row) => {
    const D = motion.bibs;

    const box = row.getBoundingClientRect();
    const visible = [...row.children].filter((li) => {
      const r = li.getBoundingClientRect();
      const shown = Math.min(r.right, box.right, window.innerWidth) - Math.max(r.left, box.left, 0);
      return shown >= r.width * D.visibleFraction;
    });
    const bib = visible[D.pick(visible.length)]?.querySelector<HTMLElement>("article");
    if (!bib || bib.dataset.flipped !== undefined) return;
    const on = window.setTimeout(() => {
      bib.dataset.nudge = "";
    }, D.delay);
    const off = window.setTimeout(() => {
      delete bib.dataset.nudge;
    }, D.delay + D.hold);
    return () => {
      clearTimeout(on);
      clearTimeout(off);
      delete bib.dataset.nudge;
    };
  });
  return (
    <ul ref={ref} className={className}>
      {children}
    </ul>
  );
}
