import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Github,
  Monitor,
  Pause,
  Play,
  Smartphone,
} from "lucide-react";
import { AppStage } from "@/components/apps/AppStage";
import { Highlight } from "@/components/notebook/Highlight";
import { SectionHead } from "@/components/notebook/SectionHead";
import { APPS } from "@/data/apps";
import { pickApp, usePickedApp } from "@/lib/app-pick";

const CHAPTER_MS = 6500;
const pill =
  "rounded-full border border-nb-rule bg-nb-card/85 shadow-[0_14px_30px_-20px_rgba(31,27,22,0.4)]";
const roundButton =
  "nb-focus grid size-10 shrink-0 place-items-center rounded-full hover:bg-nb-ink/[0.07]";

/** The apps I've shipped outside the browser, each running as a working copy in one window that turns into it. */
export function AppsSection() {
  const slug = usePickedApp();
  const at = Math.max(
    0,
    APPS.findIndex((a) => a.slug === slug),
  );
  const app = APPS[at];

  const [viewAt, setViewAt] = useState(0);
  const [chapterAt, setChapterAt] = useState(0);
  const [auto, setAuto] = useState(true);
  const [playing, setPlaying] = useState(true);
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section, { amount: 0.3 });
  const near = useInView(section, { once: true, margin: "600px 0px" });
  const reduce = useReducedMotion();
  const tabs = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ left: false, right: false });

  const view = app.views[Math.min(viewAt, app.views.length - 1)];
  const chapters = view.chapters;
  const current = chapters[Math.min(chapterAt, chapters.length - 1)];
  const running = playing && inView && !reduce;
  const ms = current.ms ?? CHAPTER_MS;

  useEffect(() => {
    setViewAt(0);
    setChapterAt(0);
    setAuto(true);
  }, [slug]);

  // the last chapter of an app hands over to the next app, so the tour keeps evolving on its own
  const step = (dir: 1 | -1, byTour = false) => {
    setAuto(byTour);
    const next = chapterAt + dir;
    if (next >= 0 && next < chapters.length) return setChapterAt(next);
    if (dir === 1) pickApp(APPS[(at + 1) % APPS.length].slug);
    else setChapterAt(chapters.length - 1);
  };
  const choose = (i: number) => {
    setPlaying(false);
    setAuto(false);
    setChapterAt(i);
  };

  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => step(1, true), ms);
    return () => clearTimeout(id);
  });

  // the tab row scrolls sideways when it doesn't fit; the arrows show only then
  useEffect(() => {
    const row = tabs.current;
    if (!row) return;
    const update = () =>
      setEdge({
        left: row.scrollLeft > 4,
        right: row.scrollLeft + row.clientWidth < row.scrollWidth - 4,
      });
    update();
    row.addEventListener("scroll", update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(row);
    return () => {
      row.removeEventListener("scroll", update);
      resize.disconnect();
    };
  }, []);

  // keep the picked tab in sight without moving the page itself
  useEffect(() => {
    const row = tabs.current;
    const tab = document.getElementById(`app-tab-${slug}`);
    if (!row || !tab) return;
    const pad = 48;
    const start = tab.offsetLeft;
    const end = start + tab.offsetWidth;
    const behavior = reduce ? "auto" : "smooth";
    if (start < row.scrollLeft + pad)
      row.scrollTo({ left: start - pad, behavior });
    else if (end > row.scrollLeft + row.clientWidth - pad)
      row.scrollTo({ left: end - row.clientWidth + pad, behavior });
  }, [slug, reduce]);

  const nudge = (dir: 1 | -1) =>
    tabs.current?.scrollBy({
      left: dir * tabs.current.clientWidth * 0.6,
      behavior: reduce ? "auto" : "smooth",
    });

  const onTabKey = (e: KeyboardEvent) => {
    const move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[
      e.key
    ];
    if (!move) return;
    e.preventDefault();
    const next = APPS[(at + move + APPS.length) % APPS.length];
    pickApp(next.slug);
    document.getElementById(`app-tab-${next.slug}`)?.focus();
  };

  return (
    <section id="apps" ref={section} className="nb-sheet" aria-label="Apps">
      <SectionHead
        label={`Apps · ${APPS.length} outside the browser`}
        title={
          <>
            Things you <Highlight>install</Highlight>.
          </>
        }
        intro="Not websites: apps for your computer and your phone. Each one below is a working copy you can click through. Pick an app and the window turns into it; the chapters move on by themselves."
      />

      <div className="nb-page-gutter pb-[clamp(64px,12svh,140px)]">
        {/* the apps, as a row of tabs above the window */}
        <div className="mb-6 flex items-center gap-2">
          {(edge.left || edge.right) && (
            <button
              type="button"
              onClick={() => nudge(-1)}
              disabled={!edge.left}
              aria-label="Scroll apps left"
              className="nb-focus grid size-9 shrink-0 place-items-center rounded-full border border-nb-rule bg-nb-card text-nb-ink transition-opacity hover:border-nb-label disabled:opacity-35"
            >
              <ChevronLeft className="size-4" />
            </button>
          )}
          <div
            ref={tabs}
            role="tablist"
            aria-label="Apps"
            onKeyDown={onTabKey}
            className="relative flex min-w-0 flex-1 gap-1.5 overflow-x-auto px-1 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            style={{
              maskImage: `linear-gradient(to right, ${edge.left ? "transparent, #000 40px" : "#000"}, ${edge.right ? "#000 calc(100% - 40px), transparent" : "#000"})`,
            }}
          >
            {APPS.map((a, i) => {
              const active = i === at;
              const Icon = a.form === "phone" ? Smartphone : Monitor;
              return (
                <button
                  key={a.slug}
                  id={`app-tab-${a.slug}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="app-stage"
                  tabIndex={active ? 0 : -1}
                  onClick={() => pickApp(a.slug)}
                  className={`nb-focus relative isolate flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-sm transition-colors ${active ? "border-nb-ink text-nb-ink" : "border-nb-rule text-nb-muted hover:border-nb-label hover:text-nb-ink"}`}
                >
                  {active && (
                    <motion.span
                      layoutId="app-tab-mark"
                      aria-hidden
                      className="absolute inset-0 -z-10 rounded-full bg-nb-highlight/50"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}
                  <Icon className="size-3.5 text-nb-label" aria-hidden />
                  <span className="font-bold">{a.name}</span>
                  {a.soon && (
                    <span className="text-[10px] tracking-[0.12em] text-nb-stamp uppercase">
                      soon
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          {(edge.left || edge.right) && (
            <button
              type="button"
              onClick={() => nudge(1)}
              disabled={!edge.right}
              aria-label="Scroll apps right"
              className="nb-focus grid size-9 shrink-0 place-items-center rounded-full border border-nb-rule bg-nb-card text-nb-ink transition-opacity hover:border-nb-label disabled:opacity-35"
            >
              <ChevronRight className="size-4" />
            </button>
          )}
        </div>

        <AppStage
          app={app}
          view={view}
          chapter={current}
          auto={auto}
          live={near}
          onInteract={() => setPlaying(false)}
        />

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <div
            className={`flex w-full min-w-0 items-center gap-1 p-1.5 sm:w-[min(100%,40rem)] ${pill}`}
          >
            <button
              type="button"
              onClick={() => (setPlaying(false), step(-1))}
              aria-label="Previous chapter"
              className={roundButton}
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (!playing) step(1, true);
                setPlaying(!playing);
              }}
              aria-label={playing ? "Pause the tour" : "Play the tour"}
              className={roundButton}
            >
              {playing ? (
                <Pause className="size-4" />
              ) : (
                <Play className="size-4" />
              )}
            </button>
            <div
              className="relative min-w-0 flex-1 px-2 pb-2"
              aria-live="polite"
            >
              <p className="truncate text-[15px]">
                <b>{current.title}</b>
                <span className="ml-2.5 text-xs text-nb-label tabular-nums">
                  {Math.min(chapterAt, chapters.length - 1) + 1} /{" "}
                  {chapters.length}
                </span>
              </p>
              <p className="truncate text-[13px] text-nb-muted">
                {current.note}
              </p>
              <span className="absolute inset-x-2 bottom-0 h-[2px] overflow-hidden rounded bg-nb-rule">
                <motion.span
                  key={`${slug}-${viewAt}-${chapterAt}-${running}`}
                  className="block h-full bg-nb-ink"
                  initial={{ width: "0%" }}
                  animate={{ width: running ? "100%" : "0%" }}
                  transition={{
                    duration: running ? ms / 1000 : 0,
                    ease: "linear",
                  }}
                />
              </span>
            </div>
            <button
              type="button"
              onClick={() => (setPlaying(false), step(1))}
              aria-label="Next chapter"
              className={roundButton}
            >
              <ChevronRight className="size-4" />
            </button>
          </div>

          {app.views.length > 1 && (
            <div
              className={`flex items-center gap-1 p-1.5 ${pill}`}
              role="radiogroup"
              aria-label="Platform"
            >
              {app.views.map((v, i) => (
                <button
                  key={v.platform}
                  type="button"
                  role="radio"
                  onClick={() => {
                    setViewAt(i);
                    setChapterAt(0);
                  }}
                  aria-checked={i === viewAt}
                  className={`nb-focus rounded-full px-4 py-2.5 text-sm ${i === viewAt ? "bg-nb-ink text-nb-paper" : "hover:bg-nb-ink/[0.07]"}`}
                >
                  {v.platform}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* every chapter as an icon, like the dock under the Perde tour */}
        <ol
          className={`mx-auto mt-3 flex w-fit max-w-full flex-wrap justify-center gap-1 p-1.5 ${pill} rounded-[22px]`}
          aria-label={`${app.name} chapters`}
        >
          {chapters.map((c, i) => {
            const Icon = c.icon;
            const on = i === Math.min(chapterAt, chapters.length - 1);
            return (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => choose(i)}
                  aria-current={on || undefined}
                  aria-label={`${i + 1}. ${c.title}`}
                  title={c.title}
                  className={`nb-focus grid size-11 place-items-center rounded-2xl transition-colors ${on ? "bg-nb-ink text-nb-paper" : "text-nb-muted hover:bg-nb-ink/[0.07] hover:text-nb-ink"}`}
                >
                  <Icon className="size-[18px]" aria-hidden />
                </button>
              </li>
            );
          })}
        </ol>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={app.slug}
            className="mt-12 grid gap-8 border-t border-nb-rule pt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
          >
            <div className="relative">
              <p className="nb-label">
                Nº {String(at + 1).padStart(2, "0")} ·{" "}
                {app.form === "phone" ? "Phone" : "Desktop"}
              </p>
              <h3 className="mt-3 text-[clamp(2.2rem,1rem+3vw,3.8rem)] leading-none font-bold tracking-[-0.03em]">
                {app.name}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Platforms">
                {app.platforms.map((p) => (
                  <li
                    key={p}
                    className="rounded-full border border-nb-rule px-3 py-1 text-xs text-nb-muted"
                  >
                    {p}
                  </li>
                ))}
              </ul>
              <p className="nb-body mt-5 max-w-[40rem]">{app.summary}</p>
              {app.soon && (
                <span className="absolute top-0 right-0 rotate-[8deg] border-[3px] border-double border-nb-stamp px-3 py-1 text-xs font-bold tracking-[0.2em] text-nb-stamp uppercase opacity-85 mix-blend-multiply lg:right-auto lg:left-[min(26rem,60%)]">
                  Coming soon
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-4">
              {app.action && (
                <a
                  href={app.action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nb-button nb-focus"
                >
                  {app.action.label}{" "}
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              )}
              {app.repo && (
              <a
                href={`https://github.com/kutluhangil/${app.repo}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${app.name} on GitHub`}
                className="nb-focus group flex items-center gap-3 text-sm text-nb-muted hover:text-nb-ink"
              >
                <span className="grid size-12 place-items-center rounded-full bg-nb-ink text-nb-paper transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-12">
                  <Github className="size-6" aria-hidden />
                </span>
                kutluhangil/{app.repo}
              </a>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
