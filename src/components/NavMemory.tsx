"use client";

import { useEffect } from "react";

/**
 * Remembers where the visitor was on the home page, so Back (or a "back to projects" link) from a subpage lands in
 * the same spot. It lives in the root layout, so it survives client-side navigation. The home engine reads the saved
 * position when it boots (features/ride/engine/engine.ts, readResume).
 */
export default function NavMemory() {
  useEffect(() => {
    const save = () => {
      try {
        if (window.location.pathname === "/") sessionStorage.setItem("home-y", String(Math.round(window.scrollY)));
      } catch {
        /* storage blocked */
      }
    };
    let t = 0;
    const onScroll = () => {
      window.clearTimeout(t);
      t = window.setTimeout(save, 120);
    };
    // Back/forward: the page we land on should resume where it was left
    // (a pop while home is already showing is a project popup closing or a #hash step: nothing to resume)
    const onPop = () => {
      if (window.location.pathname !== "/" || document.querySelector("[data-ride]")) return;
      try {
        sessionStorage.setItem("home-restore", "1");
      } catch {
        /* storage blocked */
      }
    };
    // a forward click on a link to another page: remember the spot, and the next visit to home starts fresh
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      const href = a?.getAttribute("href");
      if (!href || !href.startsWith("/") || href.startsWith("//") || href.startsWith("/#")) return;
      save();
      try {
        sessionStorage.setItem("home-restore", "0");
      } catch {
        /* storage blocked */
      }
    };
    const onHide = () => {
      if (document.visibilityState === "hidden") save();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("popstate", onPop);
    window.addEventListener("pagehide", save);
    document.addEventListener("visibilitychange", onHide);
    document.addEventListener("click", onClick, true);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("pagehide", save);
      document.removeEventListener("visibilitychange", onHide);
      document.removeEventListener("click", onClick, true);
    };
  }, []);
  return null;
}
