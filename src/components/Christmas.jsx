import { useEffect, useRef, useState } from "react";
import {
  SNOW_CHANGED_EVENT,
  canSnow,
  isChristmasSeason,
  isSnowOn,
  setSnowOn,
  startSnow,
} from "../lib/christmas";

function useSnowOn() {
  const [on, setOn] = useState(isSnowOn);
  useEffect(() => {
    const update = () => setOn(isSnowOn());
    window.addEventListener(SNOW_CHANGED_EVENT, update);
    return () => window.removeEventListener(SNOW_CHANGED_EVENT, update);
  }, []);
  return on;
}

// Place inside a "relative" box; the position and size come from className.
export function SantaHat({ className = "" }) {
  if (!isChristmasSeason()) return null;
  return (
    <svg viewBox="0 0 66 52" aria-hidden="true" className={`absolute pointer-events-none santa-hat ${className}`}>
      <path d="M12 41C13 22 24 7 40 7c10 0 17 8 18 21-5-5-9-6-12-5 3 5 5 11 6 18Z" fill="#E3263F" />
      <path d="M46 23c3 5 5 11 6 18h-9c1-8 1-14 3-18Z" fill="#B91830" />
      <rect x="6" y="38" width="52" height="12" rx="6" fill="#fff" stroke="#E4DCE6" strokeWidth="1.5" />
      <circle className="santa-pom" cx="58" cy="30" r="6.5" fill="#fff" stroke="#E4DCE6" strokeWidth="1.5" />
    </svg>
  );
}

// A short snowfall when the site opens. Clicks pass straight through.
export function Snowfall() {
  const on = useSnowOn() && canSnow();
  const canvas = useRef(null);
  useEffect(() => {
    if (on && canvas.current) return startSnow(canvas.current);
  }, [on]);
  if (!on) return null;
  return <canvas ref={canvas} aria-hidden="true" className="fixed inset-0 w-full h-full pointer-events-none z-[45]" />;
}

// Footer link to turn the snow off or play it again. Only there during the season.
export function SnowToggle({ className = "" }) {
  const on = useSnowOn();
  if (!canSnow()) return null;
  return (
    <button type="button" onClick={() => setSnowOn(!on)} className={className}>
      {on ? "Turn off the snow" : "Let it snow"}
    </button>
  );
}
