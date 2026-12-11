import { useEffect, useRef } from "react";
import { MASK, MASK_H, MASK_W } from "../data/earthMask";

const bytes = Uint8Array.from(atob(MASK), (c) => c.charCodeAt(0));
const isLand = (c: number, r: number) => {
  const i = r * MASK_W + c;
  return (bytes[i >> 3] >> (7 - (i & 7))) & 1;
};

const COLS = 72;
const TILT = (20 * Math.PI) / 180;
const SPEED = 0.18;
const ORBIT = 0.12;

const TILES = [
  { a: 4.7, bg: "#b9a8e8", glyph: "dot" },
  { a: 5.6, bg: "#a9c49a", glyph: "ring" },
  { a: 0.7, bg: "#f5d84a", glyph: "plus" },
  { a: 1.6, bg: "#e6f06a", glyph: "bars" },
  { a: 3.1, bg: "#bdbdbd", glyph: "check" },
];

function glyph(ctx: CanvasRenderingContext2D, kind: string, x: number, y: number, s: number) {
  ctx.fillStyle = "#111";
  ctx.strokeStyle = "#111";
  ctx.lineWidth = s * 0.12;
  if (kind === "dot") {
    ctx.beginPath();
    ctx.arc(x, y, s * 0.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === "ring") {
    ctx.beginPath();
    ctx.arc(x, y, s * 0.22, 0, Math.PI * 2);
    ctx.stroke();
  } else if (kind === "plus") {
    ctx.fillRect(x - s * 0.28, y - s * 0.07, s * 0.56, s * 0.14);
    ctx.fillRect(x - s * 0.07, y - s * 0.28, s * 0.14, s * 0.56);
  } else if (kind === "bars") {
    for (const k of [-1, 0, 1]) ctx.fillRect(x - s * 0.28, y + k * s * 0.2 - s * 0.05, s * 0.56, s * 0.1);
  } else {
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++)
        if ((i + j) % 2 === 0) ctx.fillRect(x - s * 0.3 + i * s * 0.15, y - s * 0.3 + j * s * 0.15, s * 0.15, s * 0.15);
  }
}

type Props = { className?: string; ring?: boolean; tiles?: boolean };

export default function PixelEarth({ className = "", ring = true, tiles = true }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let colors = { earth: "", ocean: "", ring: "" };

    const readColors = () => {
      const s = getComputedStyle(canvas);
      const v = (name: string, fallback: string) => s.getPropertyValue(name).trim() || fallback;
      colors = {
        earth: v("--earth", "#2b2bff"),
        ocean: v("--earth-ocean", "rgba(255,255,255,0.18)"),
        ring: v("--earth-ring", "#ff6a3d"),
      };
    };

    const render = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const R = Math.min(w, h) * 0.36;
      const cx = w / 2;
      const cy = h / 2;
      const cell = (2 * R) / COLS;
      const lon0 = -t * SPEED;
      const sinT = Math.sin(TILT);
      const cosT = Math.cos(TILT);

      const land = new Path2D();
      const ocean = new Path2D();
      for (let j = 0; j < COLS; j++) {
        for (let i = 0; i < COLS; i++) {
          const x = ((i + 0.5) / COLS) * 2 - 1;
          const y = 1 - ((j + 0.5) / COLS) * 2;
          const d = x * x + y * y;
          if (d > 1) continue;
          const z = Math.sqrt(1 - d);
          const lat = Math.asin(y * cosT + z * sinT);
          const lon = lon0 + Math.atan2(x, z * cosT - y * sinT);
          const c = Math.floor((((lon + Math.PI) / (2 * Math.PI)) % 1 + 1) % 1 * MASK_W);
          const r = Math.min(MASK_H - 1, Math.floor(((Math.PI / 2 - lat) / Math.PI) * MASK_H));
          const px = cx + x * R;
          const py = cy - y * R;
          if (isLand(c, r)) {
            const s = cell * 0.4;
            land.rect(px - s, py - s, 2 * s, 2 * s);
          } else {
            const s = cell * 0.09;
            ocean.rect(px - s, py - s, 2 * s, 2 * s);
          }
        }
      }
      ctx.fillStyle = colors.ocean;
      ctx.fill(ocean);
      ctx.fillStyle = colors.earth;
      ctx.fill(land);

      const orbitR = R * 1.14;
      if (ring) {
        const dots = new Path2D();
        const dr = Math.max(1.2, R * 0.008);
        for (let k = 0; k < 180; k++) {
          const a = (k / 180) * Math.PI * 2;
          const x = cx + Math.cos(a) * orbitR;
          const y = cy + Math.sin(a) * orbitR;
          dots.moveTo(x + dr, y);
          dots.arc(x, y, dr, 0, Math.PI * 2);
        }
        ctx.fillStyle = colors.ring;
        ctx.fill(dots);
      }

      if (tiles) {
        const size = R * 0.13;
        for (const tile of TILES) {
          const a = tile.a + t * ORBIT;
          const x = cx + Math.cos(a) * orbitR;
          const y = cy + Math.sin(a) * orbitR;
          ctx.fillStyle = tile.bg;
          ctx.beginPath();
          ctx.roundRect(x - size, y - size, size * 2, size * 2, size * 0.25);
          ctx.fill();
          glyph(ctx, tile.glyph, x, y, size * 2);
        }
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      readColors();
      render(0);
    };

    const loop = (now: number) => {
      if (visible) render(now / 1000);
      raf = requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    resize();
    if (!reduce) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [ring, tiles]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none ${className}`} />;
}