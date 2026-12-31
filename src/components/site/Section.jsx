// left %, size px, seconds, seconds already played
const PETALS = [
  [7, 14, 23, 10], [24, 27, 16, 12], [34, 16, 19, 19], [45, 20, 24, 7], [69, 15, 23, 5], [80, 26, 17, 13], [90, 21, 24, 7],
];

function Petals({ color, opacity }) {
  return (
    <div className="petals" aria-hidden="true">
      {PETALS.map(([left, size, seconds, played], i) => (
        <svg
          key={left}
          className={`pt${(i % 3) + 1}`}
          viewBox="0 0 24 24"
          width={size}
          height={size}
          style={{ left: `${left}%`, animationDuration: `${seconds}s`, animationDelay: `-${played}s` }}
        >
          <path d="M12 1C20 7 20 16 12 23C6 17 5 8 12 1Z" fill={color} fillOpacity={opacity} />
        </svg>
      ))}
    </div>
  );
}

const PETAL_COLORS = { soft: ["#FF65C3", 0.55], plum: ["#FF8FD0", 0.4], hot: ["#ffffff", 0.6] };

/** One full-width band. `look`: white, soft, plum, hot or berry. */
export default function Section({ look = "white", petals = false, className = "", children, ...rest }) {
  const dark = look === "plum" || look === "berry" ? "dark" : "";
  const [color, opacity] = PETAL_COLORS[look] || [];
  return (
    <section className={`s ${look} ${dark} ${className}`} {...rest}>
      {petals && <Petals color={color} opacity={opacity} />}
      <div className="wrap">{children}</div>
    </section>
  );
}
