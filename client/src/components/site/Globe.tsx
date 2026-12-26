import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { useTheme } from "@/components/theme";
import land from "@/data/land-points.json";

const SIZE = 560;
const RADIUS = 250;
const TILT = 0.42;
const TURN_PER_MS = 0.00012;
const FRAME_MS = 1000 / 30;

const PLACES = [
  { name: "Istanbul", lon: 29, lat: 41 },
  { name: "Park City", lon: -111.5, lat: 40.6 },
];

type Vec = [number, number, number];
const onSphere = (lon: number, lat: number): Vec => {
  const a = (lon * Math.PI) / 180;
  const b = (lat * Math.PI) / 180;
  return [Math.cos(b) * Math.sin(a), Math.sin(b), Math.cos(b) * Math.cos(a)];
};
const DOTS: Vec[] = Array.from({ length: land.length / 2 }, (_, i) => onSphere(land[i * 2], land[i * 2 + 1]));
const PINS = PLACES.map((p) => ({ name: p.name, at: onSphere(p.lon, p.lat) }));

/** The land as dots on a slowly turning globe, with the two cities I have worked in marked. */
export function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  const theme = useTheme();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const css = getComputedStyle(document.documentElement);
    const ink = css.getPropertyValue("--site-ink");
    const page = css.getPropertyValue("--site-page");
    const accent = css.getPropertyValue("--site-accent");
    const font = `600 15px ${css.getPropertyValue("--site-font")}`;
    const ratio = Math.min(2, window.devicePixelRatio);
    canvas.width = canvas.height = SIZE * ratio;
    ctx.scale(ratio, ratio);

    const project = ([x, y, z]: Vec, spin: number): Vec => {
      const px = x * Math.cos(spin) + z * Math.sin(spin);
      const pz = z * Math.cos(spin) - x * Math.sin(spin);
      return [SIZE / 2 + px * RADIUS, SIZE / 2 - (y * Math.cos(TILT) - pz * Math.sin(TILT)) * RADIUS, y * Math.sin(TILT) + pz * Math.cos(TILT)];
    };
    const draw = (spin: number) => {
      ctx.clearRect(0, 0, SIZE, SIZE);
      for (const dot of DOTS) {
        const [x, y, depth] = project(dot, spin);
        if (depth < -0.1) continue;
        ctx.fillStyle = `rgb(${ink} / ${(0.18 + Math.max(0, depth) * 0.6).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(x, y, 1.1 + Math.max(0, depth) * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.font = font;
      for (const pin of PINS) {
        const [x, y, depth] = project(pin.at, spin);
        if (depth < 0.1) continue;
        const alpha = Math.min(1, (depth - 0.1) * 4);
        ctx.fillStyle = `rgb(${accent} / ${alpha * 0.25})`;
        ctx.beginPath();
        ctx.arc(x, y, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgb(${accent} / ${alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 6;
        ctx.lineJoin = "round";
        ctx.strokeStyle = `rgb(${page} / ${alpha})`;
        ctx.strokeText(pin.name, x + 14, y + 5);
        ctx.fillStyle = `rgb(${ink} / ${alpha})`;
        ctx.fillText(pin.name, x + 14, y + 5);
      }
    };

    const start = -0.45; // Istanbul faces the reader first
    draw(start);
    if (reduce) return;
    let frame = 0;
    let last = 0;
    let spin = start;
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < FRAME_MS) return;
      spin -= Math.min(100, now - (last || now)) * TURN_PER_MS;
      last = now;
      draw(spin);
    };
    const watch = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(loop);
    });
    watch.observe(canvas);
    return () => {
      watch.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [reduce, theme]);

  return <canvas ref={ref} className="globe" role="img" aria-label="A globe of dots with Istanbul and Park City marked" />;
}
