/**
 * Project Deck. Designed & built by Aakash Mehra.
 *
 * A scroll-dealt deck of websites. Each card is a whole site, its live front page edge to edge. As
 * you scroll, the next card rises from below leaning toward you in 3D and out of focus, and flattens and
 * sharpens as it lands in the middle of the window; the cards beneath lean back a touch, sink back
 * and dim. The bottom-right corner of each card is cut away to hold the visit button: the project's
 * name and address.
 *
 * Scroll-linked, spring-smoothed transforms (one smoothed value drives every card), and a still,
 * sharp, straight deck under prefers-reduced-motion.
 *
 * Local changes: `step` sets the scroll length per card, and only the cards near the top of the
 * deck are rendered, so a deck of fifty sites costs the same as a deck of five.
 */
"use client";

import { useRef, type ReactNode } from "react";
import { MotionConfig, motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type Project = {
  name: string;
  /** One sentence for screen readers: what the site is. */
  summary: string;
  url: string;
  /** Short address shown on the button when the real one is long (a preview URL). */
  display?: string;
  /** A screenshot of the site, ideally 16:9. */
  image: string;
  /** A phone-sized screenshot (portrait) for small screens, where the card turns 4:5. */
  imageMobile?: string | null;
  /** The arrow's colour, from the site's own brand. */
  accent: string;
};

const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export type ProjectDeckProps = {
  projects: Project[];
  /** What the deck, each screenshot and each visit button are called. */
  label: string;
  shotLabel: (p: Project) => string;
  visitLabel: (p: Project) => string;
  /** The page ground; the cut-out corner that holds the visit button is filled with it. */
  ground?: string;
  /** Scroll length per card, in svh. */
  step?: number;
  className?: string;
  children?: ReactNode;
};

export function ProjectDeck({ projects, label, shotLabel, visitLabel, ground = "#E7E8EA", step = 100, className, children }: ProjectDeckProps) {
  const deck = useRef(null as HTMLElement | null);
  const reduce = useReducedMotion() ?? false;
  const count = projects.length;
  const { scrollYProgress } = useScroll({ target: deck, offset: ["start start", "end end"] });
  // a light, critically damped smoothing: it follows the wheel closely and never overshoots
  const progress = useSpring(scrollYProgress, { stiffness: 380, damping: 48, mass: 0.35 });

  return (
    <MotionConfig reducedMotion="user">
      {/* one step of scroll per card; the stage stays pinned while they are dealt onto it */}
      <section
        ref={deck}
        className={cn("relative w-full", className)}
        style={{ height: `calc(${Math.max(1, count - 1) * step}svh + 100svh)` }}
        aria-label={label}
      >
        <div data-solid-sticky className="sticky top-0 grid h-[100svh] place-items-center overflow-hidden px-5 [perspective:1800px] sm:px-10 lg:px-14">
          {projects.map((p, i) => (
            <Card key={p.url} p={p} i={i} count={count} progress={progress} still={reduce} ground={ground} shotLabel={shotLabel(p)} visitLabel={visitLabel(p)} />
          ))}
        </div>
      </section>
      {children}
    </MotionConfig>
  );
}

const easeOut = (t: number) => 1 - (1 - t) ** 3;
const ENTER = 0.72; // share of each card's screen spent arriving; the rest it rests in place
const BURIED = 4; // cards this deep under the top one are fully hidden, so they are not rendered
const AHEAD = 2; // cards this far from arriving are mounted early so their screenshot can load

/** How far card `j` has arrived (0 below the window, 1 landed) at deck progress `v`. */
function arrived(j: number, v: number, count: number) {
  if (j <= 0) return 1;
  const span = Math.max(1, count - 1);
  return easeOut(clamp01((v * span - (j - 1)) / ENTER));
}

/** Index of the card currently on top at deck progress `v`. */
const topCard = (v: number, count: number) => Math.round(v * Math.max(1, count - 1));

function Card({ p, i, count, progress, still, ground, shotLabel, visitLabel }: {
  p: Project; i: number; count: number; progress: MotionValue<number>; still: boolean; ground: string; shotLabel: string; visitLabel: string;
}) {
  // cards now lying on top of this one, counted smoothly; they arrive one after another, so the next three decide it
  const above = (v: number) => {
    let n = 0;
    for (let j = i + 1; j < Math.min(count, i + 4); j++) n += arrived(j, v, count);
    return n;
  };
  const display = useTransform(progress, (v) => {
    const top = topCard(v, count);
    return i >= top - BURIED && i <= top + AHEAD ? "block" : "none";
  });
  const y = useTransform(progress, (v) => `${(1 - arrived(i, v, count)) * 108 - above(v) * 5}svh`); // covered cards lift so their edges show
  const rotateX = useTransform(progress, (v) => -(1 - arrived(i, v, count)) * 30 + above(v) * 5);
  const scale = useTransform(progress, (v) => 0.9 + 0.1 * arrived(i, v, count) - above(v) * 0.05);
  const filter = useTransform(progress, (v) => `blur(${((1 - arrived(i, v, count)) ** 2 * 12 + above(v) * 1.1).toFixed(2)}px)`);
  const dim = useTransform(progress, (v) => above(v) * 0.15);
  // reduced motion: no travel, each card simply appears in place when its turn comes
  const stillY = useTransform(progress, (v) => (arrived(i, v, count) >= 0.5 ? "0svh" : "110svh"));

  return (
    <motion.article
      aria-label={`${p.name}: ${p.summary}`}
      className="col-start-1 row-start-1 mt-[4svh] w-[min(100%,calc(84svh*16/9),1200px)] origin-[50%_25%] will-change-[transform,filter] max-sm:w-full"
      style={{ zIndex: i + 1, display, ...(still ? { y: stillY } : { y, rotateX, scale, filter }) }}
    >
      <div className="relative overflow-hidden rounded-[24px] shadow-[0_50px_90px_-35px_rgba(10,12,20,0.5)]" style={{ background: ground }}>
        {/* the whole site, edge to edge */}
        <picture>
          {p.imageMobile && <source media="(max-width: 639px)" srcSet={p.imageMobile} />}
          <img
            src={p.image}
            alt={shotLabel}
            loading={i < 2 ? "eager" : "lazy"}
            decoding="async"
            className="block aspect-[16/9] w-full object-cover object-top max-sm:aspect-[4/5]"
          />
        </picture>
        <Visit p={p} ground={ground} label={visitLabel} />
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-[#0A0C14]" style={{ opacity: still ? 0 : dim }} />
      </div>
    </motion.article>
  );
}

/** The visit button, set into a corner cut out of the card. */
function Visit({ p, ground, label }: { p: Project; ground: string; label: string }) {
  const R = 18;
  const corner = (
    <svg aria-hidden width={R} height={R} viewBox={`0 0 ${R} ${R}`} className="block">
      <path d={`M${R} 0 V${R} H0 A${R} ${R} 0 0 0 ${R} 0 Z`} fill={ground} />
    </svg>
  );
  return (
    <div className="absolute right-0 bottom-0 z-10">
      <div className="absolute right-0 bottom-full">{corner}</div>
      <div className="absolute right-full bottom-0">{corner}</div>
      <a
        href={p.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="group flex items-center gap-4 rounded-tl-[20px] py-3 pr-1 pl-5 text-site-ink outline-none sm:gap-5 sm:py-4 sm:pl-7"
        style={{ background: ground }}
      >
        <span className="flex flex-col leading-tight">
          <span className="text-[16px] font-semibold tracking-[-0.015em] sm:text-[19px]">{p.name}</span>
          <span className="text-[13px] text-site-muted underline-offset-4 group-hover:underline group-focus-visible:underline sm:text-[15px]">{p.display ?? host(p.url)}</span>
        </span>
        <span
          className="grid size-11 place-items-center rounded-full text-white ring-1 ring-white/20 transition-transform duration-200 ease-out group-hover:rotate-45 group-active:scale-90 group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-offset-2 sm:size-[52px]"
          style={{ background: p.accent, outlineColor: p.accent }}
        >
          <ArrowUpRight className="size-5 sm:size-6" strokeWidth={2.2} />
        </span>
      </a>
    </div>
  );
}
