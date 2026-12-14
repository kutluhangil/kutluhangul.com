import { useRef, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { MarkerStroke } from "@/components/ui/henry";

const HIDDEN = "polygon(0% 0%, 0% 0%, -10% 100%, 0% 100%)";
const DRAWN = "polygon(0% 0%, 110% 0%, 100% 100%, 0% 100%)";

/** The hero's highlighter, drawn across a word when it scrolls into view. */
export function Highlight({ children }: { children: ReactNode }) {
  // watched on the word itself: the stroke starts fully clipped, which the observer would read as never visible
  const word = useRef<HTMLSpanElement>(null);
  const seen = useInView(word, { once: true, amount: 0.8 });

  return (
    <span ref={word} className="nb-highlighted relative isolate inline-block">
      <motion.span
        aria-hidden
        className="nb-ink-mark absolute -z-10 text-nb-highlight opacity-[0.55]"
        style={{ left: "-0.12em", right: "-0.1em", top: "0.21em", bottom: "0.25em" }}
        initial={{ clipPath: HIDDEN }}
        animate={{ clipPath: seen ? DRAWN : HIDDEN }}
        transition={{ duration: 1.1, delay: 0.25, ease: [0.4, 0, 0.3, 1] }}
      >
        <MarkerStroke className="block size-full overflow-visible" />
      </motion.span>
      {children}
    </span>
  );
}
