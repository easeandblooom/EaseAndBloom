/**
 * Christmas look: a Santa hat on the logo and falling snow.
 * It switches itself on from 1 December and off after 1 January, every year.
 */
export function isChristmasSeason(now = new Date()) {
  return now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() === 1);
}

const SNOW_KEY = "eb_snow";
export const SNOW_CHANGED_EVENT = "eb:snow-changed";

/** Phones and computers set to "reduce motion" never get snow */
export function canSnow() {
  return isChristmasSeason() && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isSnowOn() {
  try {
    return window.localStorage.getItem(SNOW_KEY) !== "off";
  } catch {
    return true;
  }
}

export function setSnowOn(on) {
  try {
    window.localStorage.setItem(SNOW_KEY, on ? "on" : "off");
  } catch {
    // Storage unavailable: the snow keeps its default
  }
  window.dispatchEvent(new Event(SNOW_CHANGED_EVENT));
}

// Pastels rather than white, so the snow shows on both light and dark pages
const COLORS = ["#F79BD3", "#B9A5F5", "#93C5F5"];
const SPRITE = 64;

/** The snow is a short welcome, not a constant distraction */
const SNOW_SECONDS = 10;
const FADE_SECONDS = 3;
/** Coming back after this long counts as opening the app again */
const REOPEN_AFTER_MS = 30 * 60 * 1000;

function drawSprite(color, star) {
  const c = document.createElement("canvas");
  c.width = c.height = SPRITE;
  const g = c.getContext("2d");
  g.translate(SPRITE / 2, SPRITE / 2);
  g.fillStyle = g.strokeStyle = color;
  if (!star) {
    g.beginPath();
    g.arc(0, 0, SPRITE * 0.26, 0, Math.PI * 2);
    g.fill();
    return c;
  }
  g.lineWidth = 5;
  g.lineCap = "round";
  for (let arm = 0; arm < 6; arm++) {
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(0, -28);
    g.moveTo(-8, -25);
    g.lineTo(0, -16);
    g.lineTo(8, -25);
    g.stroke();
    g.rotate(Math.PI / 3);
  }
  return c;
}

/** Plays a short snowfall on a full-screen canvas. Returns a function that stops it early. */
export function startSnow(canvas) {
  const g = canvas.getContext("2d");
  if (!g) return () => {};
  const stars = COLORS.map((c) => drawSprite(c, true));
  const dots = COLORS.map((c) => drawSprite(c, false));
  const pick = (list) => list[Math.floor(Math.random() * list.length)];

  let width = 0;
  let height = 0;
  let flakes = [];
  let sparks = [];
  let pointer = null;
  let frame = 0;
  let last = 0;
  let elapsed = 0;
  let hiddenAt = 0;

  const newFlake = (y) => {
    const star = Math.random() < 0.6;
    const size = star ? 11 + Math.random() * 13 : 6 + Math.random() * 9;
    return {
      x: Math.random() * width,
      y,
      size,
      speed: 18 + size * 1.7 + Math.random() * 14,
      sway: 8 + Math.random() * 18,
      phase: Math.random() * Math.PI * 2,
      angle: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 1.4,
      sprite: pick(star ? stars : dots),
      vx: 0,
      vy: 0,
    };
  };

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    g.setTransform(ratio, 0, 0, ratio, 0, 0);
    // Lighter on phones, so scrolling stays smooth and posts stay readable
    const count = Math.round(Math.min(60, Math.max(22, width / 20)));
    flakes = flakes.slice(0, count);
    while (flakes.length < count) flakes.push(newFlake(Math.random() * height));
  };

  const draw = (f, alpha) => {
    g.save();
    g.globalAlpha = alpha;
    g.translate(f.x + Math.sin(f.phase) * f.sway, f.y);
    g.rotate(f.angle);
    g.drawImage(f.sprite, -f.size / 2, -f.size / 2, f.size, f.size);
    g.restore();
  };

  const tick = (now) => {
    elapsed += (now - last) / 1000;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    g.clearRect(0, 0, width, height);
    const strength = Math.min(1, (SNOW_SECONDS + FADE_SECONDS - elapsed) / FADE_SECONDS);
    if (strength <= 0) {
      sparks = [];
      return;
    }

    for (const f of flakes) {
      // Flakes drift out of the way of the mouse
      if (pointer) {
        const dx = f.x - pointer.x;
        const dy = f.y - pointer.y;
        const near = Math.hypot(dx, dy);
        if (near < 90 && near > 0) {
          f.vx += (dx / near) * 260 * dt;
          f.vy += (dy / near) * 160 * dt;
        }
      }
      f.vx *= 0.96;
      f.vy *= 0.96;
      f.phase += dt * 0.9;
      f.angle += f.spin * dt;
      f.x += f.vx * dt;
      f.y += (f.speed + f.vy) * dt;
      if (f.y > height + 30 || f.x < -60 || f.x > width + 60) Object.assign(f, newFlake(-30));
      draw(f, 0.75 * strength);
    }

    sparks = sparks.filter((s) => (s.life = (s.life ?? 0) - dt) > 0);
    for (const s of sparks) {
      s.vy += 220 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.angle += s.spin * dt;
      draw(s, Math.min(1, (s.life ?? 0) * 1.6) * strength);
    }
    frame = requestAnimationFrame(tick);
  };

  const finished = () => elapsed >= SNOW_SECONDS + FADE_SECONDS;

  // While it snows, a tap anywhere throws up a little puff
  const onDown = (e) => {
    if (finished()) return;
    for (let i = 0; i < 9; i++) {
      const turn = Math.random() * Math.PI * 2;
      const force = 60 + Math.random() * 110;
      sparks.push({
        ...newFlake(e.clientY),
        x: e.clientX,
        sway: 0,
        spin: (Math.random() - 0.5) * 8,
        vx: Math.cos(turn) * force,
        vy: Math.sin(turn) * force - 70,
        life: 0.9,
      });
    }
    sparks = sparks.slice(-60);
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
    if (hiddenAt && Date.now() - hiddenAt > REOPEN_AFTER_MS) elapsed = 0;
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
