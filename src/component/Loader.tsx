import { useEffect, useState } from "react";

const TEXT = "Connecting your organization to the rest of the world";
const DURATION = 3400;
const WORD_STEP = 0.18;

const NODES: [number, number][] = [[58, 72], [138, 62], [160, 118], [92, 150]];
const ARCS = [
  "M58 72 Q98 28 138 62",
  "M138 62 Q172 84 160 118",
  "M160 118 Q140 160 92 150",
  "M92 150 Q50 130 58 72",
  "M58 72 Q110 110 160 118",
];
const LATITUDES = [60, 100, 140];

export default function Loader({ onDone }: { onDone: () => void }) {
  const [out, setOut] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => setOut(true), DURATION);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div
      onTransitionEnd={(e) => e.target === e.currentTarget && onDone()}
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center gap-10 bg-[#141515] px-6 text-white transition-transform duration-700 ease-[cubic-bezier(.76,0,.24,1)] ${
        out ? "-translate-y-full" : ""
      }`}
    >
      <svg viewBox="0 0 200 200" className="w-48 md:w-64" fill="none" strokeWidth="1">
        <g stroke="#ffffff" strokeOpacity="0.35">
          <circle cx="100" cy="100" r="80" />
          {[0, 1, 2, 3].map((i) => (
            <circle
              key={i}
              cx="100"
              cy="100"
              r="80"
              vectorEffect="non-scaling-stroke"
              className="globe-meridian"
              style={{ animationDelay: `${-i}s` }}
            />
          ))}
          {LATITUDES.map((y) => {
            const dx = Math.sqrt(80 * 80 - (y - 100) ** 2);
            return <line key={y} x1={100 - dx} x2={100 + dx} y1={y} y2={y} />;
          })}
        </g>

        <g stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round">
          {ARCS.map((d, i) => (
            <path
              key={d}
              d={d}
              pathLength={1}
              className="loader-arc"
              style={{ animationDelay: `${0.4 + i * 0.35}s` }}
            />
          ))}
        </g>

        <g fill="#38bdf8">
          {NODES.map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="3.5"
              className="loader-node"
              style={{ animationDelay: `${0.3 + i * 0.35}s` }}
            />
          ))}
        </g>
      </svg>

      <p className="max-w-md text-center text-2xl font-semibold leading-tight md:text-4xl">
        {TEXT.split(" ").map((w, i) => (
          <span key={i} className="loader-word" style={{ animationDelay: `${0.3 + i * WORD_STEP}s` }}>
            {w}&nbsp;
          </span>
        ))}
      </p>
    </div>
  );
}