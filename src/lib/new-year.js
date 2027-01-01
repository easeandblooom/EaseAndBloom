/**
 * New Year look: a party hat on the logo, falling confetti and a few small fireworks.
 * It switches itself on from 31 December and off after 7 January, every year.
 */
export function isNewYearSeason(now = new Date()) {
  return (now.getMonth() === 11 && now.getDate() === 31) || (now.getMonth() === 0 && now.getDate() <= 7);
}

const CONFETTI_KEY = "eb_confetti";
/** Anyone who turned the Christmas snow off doesn't get confetti either, unless she turns it on */
const SNOW_KEY = "eb_snow";
export const CONFETTI_CHANGED_EVENT = "eb:confetti-changed";

/** Phones and computers set to "reduce motion" never get confetti */
export function canCelebrate() {
  return isNewYearSeason() && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isConfettiOn() {
  try {
    const store = window.localStorage;
    return (store.getItem(CONFETTI_KEY) ?? store.getItem(SNOW_KEY)) !== "off";
  } catch {
    return true;
  }
}

export function setConfettiOn(on) {
  try {
    window.localStorage.setItem(CONFETTI_KEY, on ? "on" : "off");
  } catch {
    // Storage unavailable: the confetti keeps its default
  }
  window.dispatchEvent(new Event(CONFETTI_CHANGED_EVENT));
}

// Gold with the brand's pink and purple; strong enough to show on light and dark pages
const COLORS = ["#F2B632", "#FE6CC5", "#9B6BE0", "#6FB1F2"];
const SHAPES = ["strip", "dot", "star"];
const SPRITE = 64;

/** A short welcome, not a constant distraction */
const PARTY_SECONDS = 10;
const FADE_SECONDS = 3;
/** Coming back after this long counts as opening the app again */
const REOPEN_AFTER_MS = 30 * 60 * 1000;

function drawSprite(color, shape) {
  const c = document.createElement("canvas");
  c.width = c.height = SPRITE;
  const g = c.getContext("2d");
  g.translate(SPRITE / 2, SPRITE / 2);
  g.fillStyle = color;
  g.beginPath();
  if (shape === "strip") {
    g.rect(-24, -11, 48, 22);
  } else if (shape === "dot") {
    g.arc(0, 0, 17, 0, Math.PI * 2);
  } else {
    for (let i = 0; i < 10; i++) {
      const reach = i % 2 ? 12 : 29;
      const turn = (i * Math.PI) / 5 - Math.PI / 2;
      g.lineTo(Math.cos(turn) * reach, Math.sin(turn) * reach);
    }
    g.closePath();
  }
  g.fill();
  return c;
}

/** Plays a short burst of confetti on a full-screen canvas. Returns a function that stops it early. */
export function startConfetti(canvas) {
  const g = canvas.getContext("2d");
  if (!g) return () => {};
  const sprites = COLORS.map((color) => SHAPES.map((shape) => drawSprite(color, shape)));
  const pick = (list) => list[Math.floor(Math.random() * list.length)];

  let width = 0;
  let height = 0;
  let pieces = [];
  let sparks = [];
  let pointer = null;
  let frame = 0;
  let last = 0;
  let elapsed = 0;
  let nextFirework = 0.4;
  let hiddenAt = 0;

  const newPiece = (y) => ({
    x: Math.random() * width,
    y,
    size: 10 + Math.random() * 9,
    speed: 45 + Math.random() * 55,
    sway: 8 + Math.random() * 18,
    phase: Math.random() * Math.PI * 2,
    angle: Math.random() * Math.PI,
    spin: (Math.random() - 0.5) * 3,
    sprite: pick(pick(sprites)),
    vx: 0,
    vy: 0,
  });

  /** Sparks flying out from one point: a firework, or a tap */
  const burst = (x, y, count, force, life) => {
    const colors = [pick(sprites), pick(sprites)];
    for (let i = 0; i < count; i++) {
      const turn = ((i + Math.random() * 0.5) / count) * Math.PI * 2;
      const push = force * (0.45 + Math.random() * 0.55);
      sparks.push({
        ...newPiece(y),
        x,
        size: 6 + Math.random() * 6,
        sway: 0,
        sprite: pick(pick(colors)),
        vx: Math.cos(turn) * push,
        vy: Math.sin(turn) * push - 40,
        life: life * (0.7 + Math.random() * 0.3),
      });
    }
    sparks = sparks.slice(-160);
  };

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    g.setTransform(ratio, 0, 0, ratio, 0, 0);
    // Lighter on phones, so scrolling stays smooth and posts stay readable
    const count = Math.round(Math.min(64, Math.max(24, width / 19)));
    pieces = pieces.slice(0, count);
    while (pieces.length < count) pieces.push(newPiece(Math.random() * height - height * 0.6));
  };

  const draw = (p, alpha) => {
    g.save();
    g.globalAlpha = alpha;
    g.translate(p.x + Math.sin(p.phase) * p.sway, p.y);
    g.rotate(p.angle);
    // Squashing it as it falls looks like paper turning over
    g.scale(1, 0.25 + 0.75 * Math.abs(Math.cos(p.phase * 2)));
    g.drawImage(p.sprite, -p.size / 2, -p.size / 2, p.size, p.size);
    g.restore();
  };

  const tick = (now) => {
    elapsed += (now - last) / 1000;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    g.clearRect(0, 0, width, height);
    const strength = Math.min(1, (PARTY_SECONDS + FADE_SECONDS - elapsed) / FADE_SECONDS);
    if (strength <= 0) {
      sparks = [];
      return;
    }

    if (elapsed >= nextFirework && elapsed < PARTY_SECONDS - 1) {
      const force = Math.min(230, 120 + width / 8);
      burst(width * (0.15 + Math.random() * 0.7), height * (0.12 + Math.random() * 0.3), 26, force, 1.5);
      nextFirework = elapsed + 1.2 + Math.random();
    }

    for (const p of pieces) {
      // Confetti drifts out of the way of the mouse
      if (pointer) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const near = Math.hypot(dx, dy);
        if (near < 90 && near > 0) {
          p.vx += (dx / near) * 260 * dt;
          p.vy += (dy / near) * 160 * dt;
        }
      }
      p.vx *= 0.96;
      p.vy *= 0.96;
      p.phase += dt * 1.4;
      p.angle += p.spin * dt;
      p.x += p.vx * dt;
      p.y += (p.speed + p.vy) * dt;
      if (p.y > height + 30 || p.x < -60 || p.x > width + 60) Object.assign(p, newPiece(-30));
      draw(p, 0.8 * strength);
    }

    sparks = sparks.filter((s) => (s.life = (s.life ?? 0) - dt) > 0);
    for (const s of sparks) {
      const drag = Math.pow(0.35, dt);
      s.vx *= drag;
      s.vy = s.vy * drag + 110 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.phase += dt * 3;
      s.angle += s.spin * dt;
      draw(s, Math.min(1, (s.life ?? 0) * 1.6) * strength);
    }
    frame = requestAnimationFrame(tick);
  };

  const finished = () => elapsed >= PARTY_SECONDS + FADE_SECONDS;

  // While it plays, a tap anywhere throws up a little puff
  const onDown = (e) => {
    if (!finished()) burst(e.clientX, e.clientY, 10, 150, 0.9);
  };
  const onMove = (e) => {
    pointer = e.pointerType === "mouse" ? { x: e.clientX, y: e.clientY } : null;
  };

  // Nothing runs while the tab or app is in the background
  const play = () => {
    cancelAnimationFrame(frame);
    if (document.hidden) {
      hiddenAt = Date.now();
      return;
    }
    if (hiddenAt && Date.now() - hiddenAt > REOPEN_AFTER_MS) {
      elapsed = 0;
      nextFirework = 0.4;
    }
    if (finished()) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };

  resize();
  play();
  window.addEventListener("resize", resize);
  window.addEventListener("pointerdown", onDown, { passive: true });
  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("visibilitychange", play);
  return () => {
    cancelAnimationFrame(frame);
    g.clearRect(0, 0, width, height);
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointerdown", onDown);
    window.removeEventListener("pointermove", onMove);
    document.removeEventListener("visibilitychange", play);
  };
}
