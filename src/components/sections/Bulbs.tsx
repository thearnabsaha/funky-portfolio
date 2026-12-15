"use client";

import { useEffect, useRef } from "react";
import s from "./Finish.module.css";

/** The marquee bulbs on the contact board. Their chase only runs while the board is on screen (see Finish.module.css). */
export default function Bulbs() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) el.dataset.live = "";
        else delete el.dataset.live;
      },
      { rootMargin: "80px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={s.bulbs} aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => (
        <i key={i} />
      ))}
    </div>
  );
}
