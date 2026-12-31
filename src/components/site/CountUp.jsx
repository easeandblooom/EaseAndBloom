import { useEffect, useRef, useState } from "react";

const TARGET = 100;
const COUNT_MS = 2200;
const REPEAT_MS = 6000;

/** Counts up to 100+ while on screen. With motion turned off it simply shows 100+. */
export default function CountUp({ huge = false }) {
  const el = useRef(null);
  const [n, setN] = useState(TARGET);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let again = 0;
    let busy = false;
    let seen = false;

    const run = () => {
      const start = performance.now();
      busy = true;
      const step = (now) => {
        const k = Math.min(1, Math.max(0, (now - start) / COUNT_MS));
        setN(Math.round(TARGET * (1 - Math.pow(1 - k, 2.4))));
        if (k < 1) {
          frame = requestAnimationFrame(step);
          return;
        }
        busy = false;
        again = setTimeout(() => seen && run(), REPEAT_MS);
      };
      frame = requestAnimationFrame(step);
    };

    const watch = new IntersectionObserver(
      (entries) => {
        seen = entries[entries.length - 1].isIntersecting;
        if (seen && !busy) {
          clearTimeout(again);
          run();
        }
      },
      { threshold: 0.4 },
    );
    watch.observe(el.current);
    return () => {
      seen = false;
      watch.disconnect();
      clearTimeout(again);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <span ref={el} className={`num ${huge ? "huge" : ""}`} style={{ transform: `scale(${n < TARGET ? 0.93 : 1})` }}>
      <span className="sr-only">100+ </span>
      <span aria-hidden="true">{n}+</span>
    </span>
  );
}
