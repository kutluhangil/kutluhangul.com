import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useReducedMotion } from "motion/react";
import type { FallingWords } from "@/lib/falling-words";
import { useContent } from "@/lib/i18n";

/** From the résumé. A phone has room for the first few on the initial shelf. */
const SKILLS = ["React", "TypeScript", "Next.js", "Node.js", "Flutter", "PostgreSQL", "Docker", "Tailwind CSS", "SwiftUI", "Playwright", "Firebase"];
const ROOM = { phone: { skills: 5, maxTags: 180 }, desktop: { skills: 11, maxTags: 420 } };
const HOLD_MS = 4600;
const LEAVE_MS = 70;

type Word = { text: string; strong: boolean };

/** "I turn *ideas* into\nsoftware" → lines of words. */
const read = (line: string): Word[][] => line.split("\n").map((l) => l.split(" ").map((w) => ({ text: w.replaceAll("*", ""), strong: w.includes("*") })));

type AskForMotion = { requestPermission?: () => Promise<PermissionState> };

/**
 * The headline changes: each new line pops in word by word, and the words of the old one drop out of it
 * onto the shelf above the apps. As they keep accumulating, overflowing words tip off the edges and
 * tumble all the way down to the footer floor.
 */
export function HeroTitle() {
  const { titles, grab, tilt, tapToTilt } = useContent().hero;
  const still = useReducedMotion() ?? false;
  const title = useRef<HTMLHeadingElement>(null);
  const words = useRef<FallingWords | null>(null);
  const [turn, setTurn] = useState(0);
  const [reading, setReading] = useState(false);

  useEffect(() => {
    const zone = document.querySelector<HTMLElement>("[data-fall-zone]");
    if (!zone) return;
    let gone = false;
    const touch = matchMedia("(pointer: coarse)").matches;
    const room = zone.clientWidth < 700 ? ROOM.phone : ROOM.desktop;
    const motion = window.DeviceOrientationEvent as AskForMotion | undefined;
    const hint = !touch || still ? grab : motion?.requestPermission ? tapToTilt : tilt;
    const shelfRef = title.current?.closest<HTMLElement>(".hero-copy") ?? null;

    const start = async () => {
      const { startFallingWords } = await import("@/lib/falling-words");
      if (gone) return;
      words.current = startFallingWords(zone, {
        skills: SKILLS.slice(0, room.skills),
        hint,
        maxTags: room.maxTags,
        still,
        shelfRef,
      });
      if (touch && !still) words.current.followTilt();
    };
    const onTap = (e: MouseEvent) => {
      if (!touch || still || !(e.target as Element).closest('[data-tone="hint"]')) return;
      // iPhones only tell which way they are held after being asked from a tap.
      motion?.requestPermission?.().then(
        (answer) => answer === "granted" && words.current?.followTilt(),
        () => {},
      );
    };
    zone.addEventListener("click", onTap);
    const timer = setTimeout(start, 900);
    return () => {
      gone = true;
      clearTimeout(timer);
      zone.removeEventListener("click", onTap);
      words.current?.stop();
      words.current = null;
    };
  }, [grab, tilt, tapToTilt, still]);

  useEffect(() => {
    if (still || reading) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const leave = () => {
      if (document.hidden || !title.current) {
        timers.push(setTimeout(leave, HOLD_MS));
        return;
      }
      const spans = [...title.current.querySelectorAll<HTMLElement>("[data-word]")];
      spans.forEach((span, i) =>
        timers.push(
          setTimeout(() => {
            words.current?.drop(span.dataset.word!, span.getBoundingClientRect(), "strong" in span.dataset);
            span.style.visibility = "hidden";
          }, i * LEAVE_MS),
        ),
      );
      timers.push(setTimeout(() => setTurn((t) => t + 1), spans.length * LEAVE_MS + 160));
    };
    timers.push(setTimeout(leave, HOLD_MS));
    return () => timers.forEach(clearTimeout);
  }, [turn, reading, still]);

  const now = titles[turn % titles.length];
  let order = 0;
  return (
    <h1
      ref={title}
      className="site-h1 hero-title"
      onPointerEnter={(e) => e.pointerType === "mouse" && setReading(true)}
      onPointerLeave={() => setReading(false)}
    >
      <span className="sr-only">{titles[0].replace(/\*/g, "").replace("\n", " ")}</span>
      {/* every line takes its room in the same cell, so nothing below moves when they change */}
      {titles.map((t) => (
        <span key={t} aria-hidden className="invisible">
          {t.replaceAll("*", "").split("\n").map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </span>
      ))}
      <span key={`${turn}-${now}`} aria-hidden data-popped={turn > 0 || undefined}>
        {read(now).map((line, l) => (
          <span key={l} className="block">
            {line.map((w, i) => (
              <span key={i}>
                {i > 0 && " "}
                <span
                  className="pop-word"
                  data-word={w.text.replace(/[.,]$/, "")}
                  data-strong={w.strong ? "" : undefined}
                  style={{ "--i": order++ } as CSSProperties}
                >
                  {w.text}
                </span>
              </span>
            ))}
          </span>
        ))}
      </span>
    </h1>
  );
}
