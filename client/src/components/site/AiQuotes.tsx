import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

export type AiQuote = {
  quote: string;
  author: string;
  role: string;
};

type Phase = "writing" | "holding" | "erasing" | "pause";

const WRITE_MS = 26;
const ERASE_MS = 16;
const HOLD_MS = 4600;
const PAUSE_MS = 380;
const TRAIL = 7; // characters softly blurring out behind the eraser tip

/**
 * Rotating AI quotes placed above the "All N sites" link.
 * Each quote writes in, rests to be read, then sweeps away with a soft blur-erase trail.
 */
export function AiQuotes({ quotes, label }: { quotes: readonly AiQuote[]; label: string }) {
  const reduce = useReducedMotion() ?? false;
  const hostRef = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>(reduce ? "holding" : "writing");
  const [shown, setShown] = useState(reduce ? quotes[0]?.quote.length ?? 0 : 0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);

  const current = quotes[idx % quotes.length];
  const chars = [...current.quote];
  const total = chars.length;

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce) {
      setPhase("holding");
      setShown(total);
      return;
    }
    if (paused || !inView) return;

    if (phase === "writing") {
      if (shown >= total) {
        setPhase("holding");
        return;
      }
      const id = window.setTimeout(() => setShown((n) => Math.min(total, n + 1)), WRITE_MS);
      return () => clearTimeout(id);
    }

    if (phase === "holding") {
      const id = window.setTimeout(() => setPhase("erasing"), HOLD_MS);
      return () => clearTimeout(id);
    }

    if (phase === "erasing") {
      if (shown <= -TRAIL) {
        setPhase("pause");
        return;
      }
      const id = window.setTimeout(() => setShown((n) => n - 1), ERASE_MS);
      return () => clearTimeout(id);
    }

    // phase === "pause"
    const id = window.setTimeout(() => {
      setIdx((i) => (i + 1) % quotes.length);
      setShown(0);
      setPhase("writing");
    }, PAUSE_MS);
    return () => clearTimeout(id);
  }, [phase, shown, total, paused, inView, reduce, quotes.length]);

  const jump = (next: number) => {
    setIdx(next);
    if (reduce) {
      setShown(quotes[next].quote.length);
      setPhase("holding");
    } else {
      setShown(0);
      setPhase("writing");
    }
  };

  const authorVisible = reduce || (phase === "holding" && shown >= total) || (phase === "writing" && shown > total * 0.65);

  return (
    <div
      ref={hostRef}
      className="ai-quotes site-gutter"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <figure className="ai-quotes-frame" data-solid="box">
        <blockquote className="ai-quotes-text" aria-label={`“${current.quote}” — ${current.author}, ${current.role}`}>
          <span aria-hidden>
            <span className="ai-quotes-mark">“</span>
            {chars.map((ch, i) => {
              let opacity = 1;
              let blur = 0;
              let lift = 0;
              if (!reduce) {
                if (phase === "writing") {
                  if (i >= shown) opacity = 0;
                  else if (i === shown - 1) blur = 1.5;
                } else if (phase === "erasing") {
                  const dist = i - shown;
                  if (dist >= TRAIL) {
                    opacity = 0;
                  } else if (dist > 0) {
                    const p = dist / TRAIL;
                    opacity = Math.max(0, 1 - p);
                    blur = p * 5.5;
                    lift = -p * 4;
                  }
                } else if (phase === "pause") {
                  opacity = 0;
                }
              }
              return (
                <span
                  key={i}
                  className="ai-quotes-ch"
                  style={{
                    opacity: opacity.toFixed(3),
                    filter: blur > 0.1 ? `blur(${blur.toFixed(1)}px)` : undefined,
                    transform: lift < -0.1 ? `translateY(${lift.toFixed(1)}px)` : undefined,
                  }}
                >
                  {ch}
                </span>
              );
            })}
            {!reduce && (phase === "writing" || phase === "erasing") && (
              <span className="ai-quotes-caret" data-erasing={phase === "erasing" || undefined} />
            )}
            <span className="ai-quotes-mark" style={{ opacity: shown >= total && phase !== "erasing" && phase !== "pause" ? 1 : 0 }}>
              ”
            </span>
          </span>
        </blockquote>
        <figcaption className="ai-quotes-author" data-visible={authorVisible || undefined}>
          <strong>{current.author}</strong>
          <span aria-hidden> · </span>
          <span>{current.role}</span>
        </figcaption>
      </figure>

      <div className="ai-quotes-dots" role="tablist" aria-label={label}>
        {quotes.map((q, i) => (
          <button
            key={q.author}
            type="button"
            role="tab"
            aria-selected={i === idx}
            aria-label={q.author}
            onClick={() => jump(i)}
            className="ai-quotes-dot"
          />
        ))}
      </div>
    </div>
  );
}
