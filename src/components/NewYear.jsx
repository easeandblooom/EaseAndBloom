import { useEffect, useRef, useState } from "react";
import {
  CONFETTI_CHANGED_EVENT,
  canCelebrate,
  isNewYearSeason,
  isConfettiOn,
  setConfettiOn,
  startConfetti,
} from "../lib/new-year";

function useConfettiOn() {
  const [on, setOn] = useState(isConfettiOn);
  useEffect(() => {
    const update = () => setOn(isConfettiOn());
    window.addEventListener(CONFETTI_CHANGED_EVENT, update);
    return () => window.removeEventListener(CONFETTI_CHANGED_EVENT, update);
  }, []);
  return on;
}

// Place inside a "relative" box; the position and size come from className.
export function PartyHat({ className = "" }) {
  if (!isNewYearSeason()) return null;
  return (
    <svg viewBox="0 0 50 60" aria-hidden="true" className={`absolute pointer-events-none party-hat ${className}`}>
      <path d="M25 10 44 53Q25 60 6 53Z" fill="#6D2AA1" />
      <path d="M19.8 22h10.4l3 7H16.8Z" fill="#F2B632" />
      <path d="M12.9 38h24.2l3.4 8H9.5Z" fill="#FE6CC5" />
      <path
        className="party-star"
        d="m25 0 2.9 6.2 6.8.8-5 4.7 1.3 6.7L25 15.1l-6 3.3 1.3-6.7-5-4.7 6.8-.8Z"
        fill="#F2B632"
      />
    </svg>
  );
}

// A short burst of confetti when the site opens. Clicks pass straight through.
export function Confetti() {
  const on = useConfettiOn() && canCelebrate();
  const canvas = useRef(null);
  useEffect(() => {
    if (on && canvas.current) return startConfetti(canvas.current);
  }, [on]);
  if (!on) return null;
  return <canvas ref={canvas} aria-hidden="true" className="fixed inset-0 w-full h-full pointer-events-none z-[45]" />;
}

// Footer link to turn the confetti off or play it again. Only there during the season.
export function ConfettiToggle({ className = "" }) {
  const on = useConfettiOn();
  if (!canCelebrate()) return null;
  return (
    <button type="button" onClick={() => setConfettiOn(!on)} className={className}>
      {on ? "Turn off the confetti" : "Play the confetti"}
    </button>
  );
}
