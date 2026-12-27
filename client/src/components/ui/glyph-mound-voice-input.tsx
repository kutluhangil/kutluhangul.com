"use client";

import { Fragment, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";

export type GlyphMoundVariant = "glyph" | "dots";

export interface GlyphMoundTiming {
  firstWord: number;
  perWord: number;
  flight: number;
  resolve: number;
  thinkAfter: number;
  think: number;
  hold: number;
  clearStagger: number;
  clearDur: number;
  emptyGap: number;
  restBeforeTap: number;
}

export interface GlyphMoundVoiceInputProps {
  /** "glyph": the mound is drawn in shimmering monospace characters. "dots": a dot matrix whose dot size follows the level. */
  variant?: GlyphMoundVariant;
  /** The words the input "hears". They fly out of the mound and land in order. Split on ordinary spaces only, so a no-break space keeps two words together. */
  phrase?: string;
  /** Optional word(s) to highlight in the accent colour (e.g. an app name). */
  highlight?: string;
  /** Accent colour for highlighted words. */
  accentColor?: string;
  /** RGB triplet for the shimmering mound and particles. */
  moundColor?: string;
  /** Shown while the field is empty (only when showControls is true). */
  placeholder?: string;
  /** Shown from the tap until the first word lands (only when showControls is true). */
  listeningLabel?: string;
  /** Loop the whole take (tap, dictate, think, clear) without interaction. */
  autoPlay?: boolean;
  /** Pause the clock while hovered or externally paused. */
  paused?: boolean;
  /** Show the microphone button, dictation timer and voice placeholders. Set false to use only the glyph mound text animation. */
  showControls?: boolean;
  /** Render inside a host container without the standalone dark wrapper card. */
  headless?: boolean;
  /** Override timeline durations for snappier banner cycles. */
  timing?: Partial<GlyphMoundTiming>;
  /** Height of the stage the card is centred in (standalone mode). */
  height?: string | number;
  className?: string;
  textClassName?: string;
  /** Called once a take finishes resolving, with the full transcript. */
  onTranscript?: (text: string) => void;
  /** Called right after the words finish blurring out, before the next loop begins. */
  onCycleComplete?: () => void;
}

type Phase = "idle" | "listening" | "thinking" | "done" | "clearing";

// #region timeline
export const T: GlyphMoundTiming = {
  firstWord: 1.4,
  perWord: 0.3,
  flight: 0.62,
  resolve: 0.5,
  thinkAfter: 0.3,
  think: 2.3,
  hold: 3.1,
  clearStagger: 0.02,
  clearDur: 0.4,
  emptyGap: 0.45,
  restBeforeTap: 1.0,
};

export interface Timeline {
  preClear: boolean;
  tap: number;
  spawns: number[];
  /** When the mound starts to sink: it settles while the last words are still in flight. */
  fall: number;
  think: number;
  done: number;
  clear: number;
  placeholder: number;
  next: number;
}

export function clearSpan(words: number, timing: GlyphMoundTiming = T) {
  return Math.max(0, words - 1) * timing.clearStagger + timing.clearDur;
}

export function makeTimeline(words: number, tap: number, preClear: boolean, loop: boolean, timing: GlyphMoundTiming = T): Timeline {
  const spawns = Array.from({ length: words }, (_, i) => tap + timing.firstWord + i * timing.perWord);
  const last = spawns[spawns.length - 1] ?? tap + timing.firstWord;
  const think = last + timing.thinkAfter;
  const done = think + timing.think;
  const clear = loop ? done + timing.hold : Infinity;
  const placeholder = clear + clearSpan(words, timing) + timing.emptyGap;
  return {
    preClear,
    tap,
    spawns,
    fall: Math.max(tap + 0.2, think - 0.9),
    think,
    done,
    clear,
    placeholder,
    next: placeholder + timing.restBeforeTap,
  };
}

export function phaseAt(tl: Timeline, t: number): Phase {
  if (t < tl.tap) return tl.preClear ? "clearing" : "idle";
  if (t < tl.think) return "listening";
  if (t < tl.done) return "thinking";
  if (t < tl.clear) return "done";
  if (t < tl.placeholder) return "clearing";
  return "idle";
}

/** Squeeze the words still to come into a quick burst (the user pressed stop). */
export function stopEarly(tl: Timeline, t: number, loop: boolean, timing: GlyphMoundTiming = T): Timeline {
  if (t < tl.tap || t >= tl.think) return tl;
  const spawns = tl.spawns.map((s, i) => {
    if (s <= t) return s;
    const k = tl.spawns.slice(0, i).filter((x) => x > t).length;
    return t + 0.05 + k * 0.07;
  });
  const last = spawns[spawns.length - 1] ?? t;
  const think = Math.max(t + 0.05, last + 0.15);
  const done = think + timing.think;
  const clear = loop ? done + timing.hold : Infinity;
  const placeholder = clear + clearSpan(spawns.length, timing) + timing.emptyGap;
  return { ...tl, spawns, fall: Math.min(tl.fall, t), think, done, clear, placeholder, next: placeholder + timing.restBeforeTap };
}
// #endregion

const hn = (a: number, b: number, c: number) => {
  const s = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453;
  return s - Math.floor(s);
};
const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (v: number) => {
  const x = clamp01(v);
  return x * x * (3 - 2 * x);
};

const TIER_FAINT = ".,:;~-=+'";
const TIER_LOW = "()/|1?ijltfrxvnuczj";
const TIER_MID = "JUYXCLQ0Zmwqpdbkhao";
const TIER_HIGH = "*#%&8$BMW@";

function pickChar(v: number) {
  const tier = v < 0.12 ? TIER_FAINT : v < 0.38 ? TIER_LOW : v < 0.62 ? TIER_MID : TIER_HIGH;
  return tier[(Math.random() * tier.length) | 0];
}

interface Particle {
  word: number;
  born: number;
  dur: number;
  x0: number;
  y0: number;
  cx: number;
  cy: number;
  x1: number;
  y1: number;
  size: number;
}

const stripPunct = (w: string) => w.replace(/^[^A-Za-z0-9ÇĞİÖŞÜçğıöşü]+|[^A-Za-z0-9ÇĞİÖŞÜçğıöşü]+$/g, "").toLowerCase();

export default function GlyphMoundVoiceInput({
  variant = "glyph",
  phrase = "Remind me to send Client\u00a01 the case study, then book a quiet call with Client\u00a02 on Friday.",
  highlight,
  accentColor = "#ff9a3d",
  moundColor = "244,244,244",
  placeholder = "Tap the key and speak",
  listeningLabel = "Listening…",
  autoPlay = true,
  paused = false,
  showControls = true,
  headless = false,
  timing: timingOverride,
  height = "100svh",
  className = "",
  textClassName = "",
  onTranscript,
  onCycleComplete,
}: GlyphMoundVoiceInputProps) {
  const words = useMemo(() => phrase.trim().split(/[ \t\r\n]+/).filter(Boolean), [phrase]);
  const highlightSet = useMemo(() => {
    if (!highlight) return null;
    return new Set(highlight.trim().split(/[ \t\r\n]+/).map(stripPunct).filter(Boolean));
  }, [highlight]);
  const timing = useMemo<GlyphMoundTiming>(() => ({ ...T, ...timingOverride }), [timingOverride]);

  const cardRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const idlePhRef = useRef<HTMLSpanElement>(null);
  const listenPhRef = useRef<HTMLSpanElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const [phase, setPhase] = useState<Phase>("idle");
  const [seconds, setSeconds] = useState(0);

  const eng = useRef({
    clock: 0,
    tl: null as Timeline | null,
    t0: 0,
    spawned: 0,
    particles: [] as Particle[],
    chars: [] as string[],
    color: moundColor,
    dark: true,
    phase: "idle" as Phase,
    seconds: -1,
    reported: false,
    cycleFired: false,
    reduced: false,
  });

  const propsRef = useRef({ autoPlay, paused, onTranscript, onCycleComplete, words, variant, timing, moundColor, showControls });
  propsRef.current = { autoPlay, paused, onTranscript, onCycleComplete, words, variant, timing, moundColor, showControls };

  const begin = useCallback((preClear: boolean, tap: number) => {
    const e = eng.current;
    e.t0 = e.clock;
    e.tl = makeTimeline(propsRef.current.words.length, tap, preClear, propsRef.current.autoPlay, propsRef.current.timing);
    e.spawned = 0;
    e.particles = [];
    e.reported = false;
    e.cycleFired = false;
  }, []);

  useEffect(() => {
    wordRefs.current = wordRefs.current.slice(0, words.length);
    if (autoPlay) begin(false, showControls ? 0.55 : 0.08);
    else eng.current.tl = null;
  }, [autoPlay, words, showControls, begin]);

  const onPress = () => {
    const e = eng.current;
    const t = e.clock - e.t0;
    const p = e.tl ? phaseAt(e.tl, t) : "idle";
    if (p === "listening" && e.tl) {
      e.tl = stopEarly(e.tl, t, propsRef.current.autoPlay, propsRef.current.timing);
      return;
    }
    if (p === "thinking") return;
    const hasText = p === "done" || p === "clearing";
    begin(hasText, hasText ? clearSpan(propsRef.current.words.length, propsRef.current.timing) + 0.25 : 0.12);
  };

  useEffect(() => {
    const card = cardRef.current;
    const canvas = canvasRef.current;
    if (!card || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const e = eng.current;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    e.reduced = mq.matches;
    const onMq = () => (e.reduced = mq.matches);
    mq.addEventListener?.("change", onMq);

    let w = 0;
    let h = 0;
    let dpr = 1;
    const resize = () => {
      const r = card.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(card);

    let visible = true;
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting));
    io.observe(card);

    let raf = 0;
    let last = performance.now();

    const moundCentre = (t: number) => w * (0.48 + 0.045 * Math.sin(t * 0.9) + 0.025 * Math.sin(t * 2.3 + 1));

    const shape = (x: number, t: number, still: boolean) => {
      const c = still ? w * 0.48 : moundCentre(t);
      const dx = Math.abs(x - c) / (w * 0.36);
      const tri = dx < 1 ? (1 - dx) ** 1.15 : 0;
      const gau = Math.exp(-(((x - c) / (w * 0.16)) ** 2));
      const so = still ? w * 0.08 : w * 0.1 * Math.sin(t * 1.3 + 1);
      const sec = 0.3 * Math.exp(-(((x - c - so) / (w * 0.06)) ** 2));
      const so2 = still ? -w * 0.12 : -w * 0.14 * Math.sin(t * 0.7 + 2);
      const third = still ? 0 : 0.22 * Math.max(0, Math.sin(t * 1.9)) * Math.exp(-(((x - c - so2) / (w * 0.05)) ** 2));
      const loud = still
        ? 1
        : 0.7 + 0.22 * (0.5 + 0.5 * Math.sin(t * 8.3)) * (0.5 + 0.5 * Math.sin(t * 2.9 + 1)) + 0.08 * Math.sin(t * 11.3 + x * 0.035);
      return ((0.6 * tri + 0.4 * gau + sec + third) / 1.05) * loud;
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || document.hidden) return;

      const { autoPlay: loop, paused: isPaused, words: ws, variant: v, onTranscript: report, onCycleComplete: onCycle, timing: tm, moundColor: mc } = propsRef.current;
      e.color = mc;
      // Only pause while the full phrase is resting on screen, so manual prev/next clicks still animate in immediately.
      const preT = e.clock - e.t0;
      const prePhase: Phase = e.tl ? phaseAt(e.tl, preT) : "idle";
      if (!isPaused || prePhase !== "done") e.clock += dt;

      let tl = e.tl;
      let t = e.clock - e.t0;
      if (tl && loop && t >= tl.next) {
        if (onCycle) {
          if (!e.cycleFired) {
            e.cycleFired = true;
            onCycle();
          }
        } else {
          begin(false, 0);
          tl = e.tl;
          t = 0;
        }
      }

      const ph: Phase = tl ? phaseAt(tl, t) : "idle";
      if (ph !== e.phase) {
        e.phase = ph;
        setPhase(ph);
        if (ph === "done" && !e.reported) {
          e.reported = true;
          report?.(ws.join(" "));
        }
      }
      const secs = tl && ph === "listening" ? Math.floor(Math.max(0, t - tl.tap)) : 0;
      if (secs !== e.seconds) {
        e.seconds = secs;
        setSeconds(secs);
      }

      const reduced = e.reduced;

      if (idlePhRef.current) {
        const idleOp = !tl
          ? 1
          : t < tl.tap
            ? tl.preClear
              ? 0
              : 1 - smooth((t - (tl.tap - 0.12)) / 0.12)
            : smooth((t - tl.placeholder) / 0.4);
        idlePhRef.current.style.opacity = String(idleOp);
      }
      if (listenPhRef.current) {
        const firstSpawn = tl ? (tl.spawns[0] ?? tl.think) : 0;
        const listenOp =
          tl && t >= tl.tap && t < tl.think + 0.3
            ? smooth((t - tl.tap - 0.12) / 0.15) * (1 - smooth((t - firstSpawn - 0.05) / 0.3))
            : 0;
        listenPhRef.current.style.opacity = String(listenOp);
      }

      for (let i = 0; i < ws.length; i++) {
        const el = wordRefs.current[i];
        if (!el) continue;
        let op = reduced ? 1 : 0;
        let blur = 0;
        let lift = 0;
        if (tl && !reduced) {
          if (t < tl.tap) {
            if (tl.preClear) {
              const c = clamp01((t - i * tm.clearStagger) / tm.clearDur);
              op = 1 - c;
              blur = 6 * c;
            }
          } else if (t >= tl.clear) {
            const c = clamp01((t - tl.clear - i * tm.clearStagger) / tm.clearDur);
            op = 1 - smooth(c);
            blur = 6 * c;
            lift = -3 * smooth(c);
          } else {
            const land = tl.spawns[i] + tm.flight;
            const p = clamp01((t - land + 0.1) / tm.resolve);
            op = p <= 0 ? 0 : 0.3 + 0.7 * smooth(p);
            blur = 7 * (1 - smooth(p));
          }
        }
        el.style.opacity = op.toFixed(3);
        el.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : "none";
        el.style.transform = lift < -0.05 ? `translateY(${lift.toFixed(2)}px)` : "";
      }

      if (buttonRef.current && tl && !reduced) {
        const k = Math.exp(-(((t - tl.tap) / 0.07) ** 2));
        buttonRef.current.style.transform = k > 0.01 ? `scale(${(1 - 0.08 * k).toFixed(3)})` : "";
      }

      // ---- Canvas ----
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (!tl || w === 0 || h === 0) return;

      let env = 0;
      if (t >= tl.tap && t < tl.done) env = smooth((t - tl.tap - 0.04) / 0.85) * (1 - 0.72 * smooth((t - tl.fall) / 1.0));
      else if (t >= tl.done && t < tl.clear) env = 0.26;
      else if (t >= tl.clear) env = 0.26 * (1 - smooth((t - tl.clear) / 0.6));

      const col = e.color;
      const still = reduced;
      const base = h - 4;
      const maxMoundH = Math.min(62, h * 0.56);

      if (env > 0.005) {
        if (v === "glyph") {
          const cw = 5.4;
          const rh = 7.4;
          const cols = Math.floor((w - 8) / cw);
          const x0 = (w - cols * cw) / 2;
          const rows = Math.max(6, Math.min(12, Math.floor(maxMoundH / rh) + 2));
          if (e.chars.length !== cols * rows) e.chars = new Array(cols * rows).fill("");
          ctx.font = `500 7.8px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          const c = still ? w * 0.48 : moundCentre(t);
          for (let ci = 0; ci < cols; ci++) {
            const x = x0 + (ci + 0.5) * cw;
            const hp = env * maxMoundH * shape(x, t, still);
            const floor = env * Math.exp(-(((x - c) / (w * 0.36)) ** 8));
            for (let r = 0; r < rows; r++) {
              const yc = r * rh + rh / 2;
              const d = hp - yc;
              let lv = d > 0 ? clamp01(d / (26 * Math.max(0.45, env)) + 0.3) : -1;
              if (r === 0 && floor > 0.2) lv = Math.max(lv, 0.18 + 0.3 * floor);
              let alpha: number;
              if (lv < 0) {
                if (d < -14 || still || Math.abs(x - c) > w * 0.36) continue;
                const idx = ci * rows + r;
                const seed = Math.sin(idx * 12.9898 + Math.floor(t * 9) * 78.233) * 43758.5453;
                if (seed - Math.floor(seed) > 0.1 * env) continue;
                lv = 0.05;
                alpha = 0.32 * env;
              } else {
                const n = still ? 0.7 : hn(ci, r, Math.floor(t * 12));
                if (r > 0 && n < 0.1 * (1 - lv)) continue;
                lv = clamp01(lv * (0.75 + 0.4 * n));
                alpha = (0.22 + 0.78 * lv) * Math.min(1, env * 3);
              }
              const idx = ci * rows + r;
              if (!e.chars[idx] || (!still && Math.random() < 0.32)) e.chars[idx] = pickChar(lv);
              ctx.fillStyle = `rgba(${col},${alpha.toFixed(3)})`;
              ctx.fillText(e.chars[idx], x, base - yc + 2);
            }
          }
        } else {
          const pitch = 4.8;
          const cols = Math.floor((w - 8) / pitch);
          const x0 = (w - cols * pitch) / 2;
          const rows = 14;
          const c = still ? w * 0.48 : moundCentre(t);
          for (let ci = 0; ci < cols; ci++) {
            const x = x0 + (ci + 0.5) * pitch;
            const hp = env * maxMoundH * shape(x, t, still);
            const floor = env * Math.exp(-(((x - c) / (w * 0.36)) ** 8));
            for (let r = 0; r < rows; r++) {
              const yc = r * pitch + pitch / 2;
              const d = hp - yc;
              let lv = d > 0 ? clamp01(d / (26 * Math.max(0.45, env)) + 0.12) : -1;
              if (r === 0 && floor > 0.2) lv = Math.max(lv, 0.1 + 0.35 * floor * (0.6 + 0.4 * Math.sin(ci * 1.7 + t * 6)));
              let rad: number;
              let alpha: number;
              if (lv < 0) {
                if (d < -10 || still || Math.abs(x - c) > w * 0.36) continue;
                const seed = Math.sin((ci * rows + r) * 12.9898 + Math.floor(t * 9) * 78.233) * 43758.5453;
                if (seed - Math.floor(seed) > 0.12 * env) continue;
                rad = 0.5;
                alpha = 0.35 * env;
              } else {
                const n = still ? 0.7 : hn(ci, r, Math.floor(t * 12));
                if (r > 0 && n < 0.34 * (1 - lv)) continue;
                const q = clamp01(lv * (0.3 + 0.95 * n));
                rad = 0.45 + 1.75 * q ** 1.25;
                alpha = (0.3 + 0.7 * q) * Math.min(1, env * 3);
              }
              ctx.fillStyle = `rgba(${col},${alpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(x, base - yc + 2, rad, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      // ---- Particles: peel off the mound and stream to each word ----
      if (!reduced) {
        while (e.spawned < ws.length && t >= tl.spawns[e.spawned]) {
          const i = e.spawned++;
          const el = wordRefs.current[i];
          if (!el) continue;
          const cr = card.getBoundingClientRect();
          const r = el.getBoundingClientRect();
          const tx = r.left - cr.left;
          const ty = r.top - cr.top + r.height / 2;
          const n = Math.min(26, 12 + Math.round(ws[i].length * 1.8));
          const c = moundCentre(t);
          for (let k = 0; k < n; k++) {
            const sx = c + (Math.random() - 0.5) * w * 0.15;
            const sy = base - env * maxMoundH * shape(sx, t, false) + 4;
            const x1 = tx + Math.random() * r.width;
            const y1 = ty + (Math.random() - 0.5) * r.height * 0.7;
            e.particles.push({
              word: i,
              born: tl.spawns[i] + Math.random() * 0.24,
              dur: Math.max(0.28, tm.flight - 0.15 + Math.random() * 0.2),
              x0: sx,
              y0: sy,
              cx: (sx + x1) / 2 + (Math.random() - 0.3) * 50,
              cy: Math.min(sy, y1) - 6 - Math.random() * 24,
              x1,
              y1,
              size: v === "glyph" ? 1.5 + Math.random() * 1.1 : 0.9 + Math.random() * 0.8,
            });
          }
        }

        const at = (p: Particle, u: number) => {
          const q = u < 0.5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2;
          const a = 1 - q;
          return [a * a * p.x0 + 2 * a * q * p.cx + q * q * p.x1, a * a * p.y0 + 2 * a * q * p.cy + q * q * p.y1];
        };
        const keep: Particle[] = [];
        for (const p of e.particles) {
          const age = t - p.born;
          if (age < 0) {
            keep.push(p);
            continue;
          }
          const u = age / p.dur;
          if (u > 1.45) continue;
          keep.push(p);
          const fade = u <= 1 ? 1 : 1 - (u - 1) / 0.45;
          const [x, y] = at(p, Math.min(1, u));
          const jx = u > 1 ? (Math.random() - 0.5) * 1.6 : 0;
          const jy = u > 1 ? (Math.random() - 0.5) * 1.6 : 0;
          if (u > 0.04 && u < 1) {
            const [bx, by] = at(p, Math.max(0, u - 0.07));
            const g = ctx.createLinearGradient(bx, by, x, y);
            g.addColorStop(0, `rgba(${col},0)`);
            g.addColorStop(1, `rgba(${col},${(0.42 * fade).toFixed(3)})`);
            ctx.strokeStyle = g;
            ctx.lineWidth = p.size * 0.7;
            ctx.beginPath();
            ctx.moveTo(bx, by);
            ctx.lineTo(x, y);
            ctx.stroke();
          }
          ctx.fillStyle = `rgba(${col},${(0.95 * fade).toFixed(3)})`;
          if (v === "glyph") ctx.fillRect(x + jx - p.size / 2, y + jy - p.size / 2, p.size, p.size);
          else {
            ctx.beginPath();
            ctx.arc(x + jx, y + jy, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        e.particles = keep;
      }

      // ---- Glow: one blurred copy of the frame on top ----
      if ("filter" in ctx) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = 0.65;
        ctx.filter = `blur(${(2.8 * dpr).toFixed(1)}px)`;
        ctx.drawImage(canvas, 0, 0);
        ctx.restore();
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mq.removeEventListener?.("change", onMq);
    };
  }, [begin]);

  const live = phase === "listening" || phase === "thinking";
  const statusRef = useRef("0:00");
  if (phase === "thinking") statusRef.current = "thinking";
  else if (phase === "listening") statusRef.current = `0:${String(Math.min(59, seconds)).padStart(2, "0")}`;
  const status = statusRef.current;
  const label = phase === "listening" ? "Stop dictation" : phase === "thinking" ? "Transcribing" : "Start dictation";

  const icon = (on: boolean) =>
    `absolute inset-0 grid place-items-center transition-[opacity,transform] motion-reduce:transition-none ${
      on ? "opacity-100 scale-100 duration-200 delay-[120ms]" : "opacity-0 scale-75 duration-[140ms] delay-0"
    }`;

  const wordNodes = (
    <span className="relative block">
      {words.map((wd, i) => {
        const isAccent = highlightSet?.has(stripPunct(wd)) ?? false;
        return (
          <Fragment key={`${i}-${wd}`}>
            <span
              ref={(el) => {
                wordRefs.current[i] = el;
              }}
              className="inline-block"
              style={{ opacity: 0, color: isAccent ? accentColor : undefined }}
            >
              {wd}
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        );
      })}
    </span>
  );

  if (headless) {
    return (
      <div ref={cardRef} className={`relative w-full overflow-hidden ${className}`}>
        <div className={`relative z-[1] select-none pb-11 ${textClassName}`} aria-live="polite">
          {wordNodes}
        </div>
        <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0" />
      </div>
    );
  }

  return (
    <div
      className={`relative flex w-full items-center justify-center bg-background px-4 ${className}`}
      style={
        {
          width: "100%",
          height,
          minHeight: 200,
          "--color-background": "#0b0b0b",
          "--color-foreground": "#f4f4f4",
          "--color-muted-foreground": "#8a8a8a",
          colorScheme: "dark",
        } as CSSProperties
      }
    >
      <div
        ref={cardRef}
        className="relative w-full overflow-hidden"
        style={{
          maxWidth: 440,
          height: 136,
          color: "var(--color-foreground)",
          borderRadius: 22,
          background: "color-mix(in oklab, var(--color-foreground) 7%, var(--color-background))",
          boxShadow:
            "inset 0 1px 0 color-mix(in oklab, var(--color-foreground) 6%, transparent), 0 0 0 1px color-mix(in oklab, var(--color-foreground) 5%, transparent), 0 24px 48px -16px color-mix(in oklab, black 45%, transparent)",
        }}
      >
        <div
          className="absolute select-none"
          style={{ left: 18, top: 15, right: showControls ? 92 : 18, fontSize: 14, lineHeight: "19.5px", maxHeight: 78, overflow: "hidden" }}
          aria-live="polite"
        >
          {showControls && (
            <>
              <span
                ref={idlePhRef}
                aria-hidden={phase !== "idle"}
                className="pointer-events-none absolute left-0 top-0 whitespace-nowrap text-muted-foreground"
                style={{ opacity: 1 }}
              >
                {placeholder}
              </span>
              <span
                ref={listenPhRef}
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 whitespace-nowrap text-muted-foreground"
                style={{ opacity: 0 }}
              >
                {listeningLabel}
              </span>
            </>
          )}
          <p className="relative m-0" style={{ color: "color-mix(in oklab, var(--color-foreground) 92%, transparent)" }}>
            {wordNodes}
          </p>
        </div>

        <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute left-0 top-0" />

        {showControls && (
          <>
            <div
              className={`absolute flex items-center gap-[5px] text-muted-foreground transition-opacity duration-300 motion-reduce:transition-none ${
                live ? "opacity-100" : "opacity-0"
              }`}
              style={{ right: 19, top: 15, height: 19.5, fontSize: 11, fontVariantNumeric: "tabular-nums" }}
              aria-hidden={!live}
            >
              <span
                className={`block rounded-full ${status === "thinking" ? "gmv-pulse motion-reduce:animate-none" : ""}`}
                style={{ background: "var(--color-foreground)", width: 5, height: 5 }}
              />
              <span>{status}</span>
            </div>

            <button
              ref={buttonRef}
              type="button"
              onClick={onPress}
              aria-label={label}
              className="absolute grid place-items-center rounded-full outline-none transition-[background-color] duration-200 focus-visible:ring-2 focus-visible:ring-foreground/40 active:scale-95 motion-reduce:transition-none"
              style={{
                right: 14,
                bottom: 21,
                width: 41,
                height: 41,
                background: "color-mix(in oklab, var(--color-foreground) 14%, var(--color-background))",
                color: "var(--color-foreground)",
              }}
            >
              <span className={icon(!live)}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <rect x="9" y="2.5" width="6" height="12" rx="3" />
                  <path d="M5 11a7 7 0 0 0 14 0" />
                  <path d="M12 18v3.5" />
                </svg>
              </span>
              <span className={icon(phase === "listening")}>
                <span className="block" style={{ background: "var(--color-foreground)", width: 11, height: 11, borderRadius: 2.5 }} />
              </span>
              <span className={icon(phase === "thinking")}>
                <span className="flex gap-[3px]">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="block rounded-full" style={{ background: "var(--color-foreground)", width: 3.5, height: 3.5 }} />
                  ))}
                </span>
              </span>
            </button>
          </>
        )}

        <style>{`
          @keyframes gmv-pulse { 0%, 100% { opacity: 1 } 50% { opacity: 0.3 } }
          .gmv-pulse { animation: gmv-pulse 1.1s ease-in-out infinite; }
          @media (prefers-reduced-motion: reduce) { .gmv-pulse { animation: none; } }
        `}</style>
      </div>
    </div>
  );
}
