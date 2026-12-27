import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, Monitor, Pause, Play, Smartphone } from "lucide-react";
import { Device, deviceSize } from "@/components/apps/Device";
import { APPS, type AppEntry } from "@/data/apps";
import { pickApp, usePickedApp } from "@/lib/app-pick";
import { useContent, useLang } from "@/lib/i18n";
import { GITHUB_USER } from "@/lib/projects";

const CHAPTER_MS = 6500;
const BEZEL = 8;
/** From this width up the window and the phone stand side by side; below it only the picked one is shown. */
const PAIR_WIDTH = 820;
const PHONE_TO_WINDOW = 0.28;
const OVERLAP = 0.05;

type Form = AppEntry["form"];
type Slot = { slug: string; view: number; chapter: number };
const firstOf = (form: Form): Slot => ({ slug: APPS.en.find((a) => a.form === form)!.slug, view: 0, chapter: 0 });
/** What a device shows: its app, the platform view and the chapter in it. */
function read(apps: AppEntry[], slot: Slot) {
  const app = apps.find((a) => a.slug === slot.slug) ?? apps[0];
  const view = app.views[Math.min(slot.view, app.views.length - 1)];
  const at = Math.min(slot.chapter, view.chapters.length - 1);
  return { app, view, at, chapter: view.chapters[at] };
}

function useBox() {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ width: 0, viewport: 0 });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setBox({ width: el.clientWidth, viewport: window.innerHeight });
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  return [ref, box] as const;
}

/** The apps, each running as a working copy: desktop ones in the window, phone ones in the phone beside it. */
export function AppsShowcase() {
  const text = useContent().apps;
  const apps = APPS[useLang()];
  const slug = usePickedApp();
  const picked = apps.find((a) => a.slug === slug) ?? apps[0];
  const [slots, setSlots] = useState<Record<Form, Slot>>(() => ({ desktop: firstOf("desktop"), phone: firstOf("phone") }));
  const [auto, setAuto] = useState(true);
  const [playing, setPlaying] = useState(true);
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section, { amount: 0.25 });
  const near = useInView(section, { once: true, margin: "400px 0px" });
  const [pageLoaded, setPageLoaded] = useState(document.readyState === "complete");
  const reduce = useReducedMotion();
  const [boxRef, box] = useBox();

  // the copies wait for the page itself, so they never slow the first paint
  useEffect(() => {
    if (pageLoaded) return;
    const done = () => setPageLoaded(true);
    window.addEventListener("load", done, { once: true });
    return () => window.removeEventListener("load", done);
  }, [pageLoaded]);

  // a newly picked app opens at its beginning, in the device it belongs to
  if (slots[picked.form].slug !== picked.slug) setSlots({ ...slots, [picked.form]: { slug: picked.slug, view: 0, chapter: 0 } });

  const active = read(apps, slots[picked.form]);
  const { app, view, at, chapter } = active;
  const chapters = view.chapters;
  const running = playing && inView && !reduce;
  const ms = chapter.ms ?? CHAPTER_MS;

  const patch = (change: Partial<Slot>) => setSlots((s) => ({ ...s, [picked.form]: { ...s[picked.form], ...change } }));
  // the last chapter of an app hands over to the next app, so the tour keeps going on its own
  const step = (dir: 1 | -1, byTour = false) => {
    setAuto(byTour);
    const next = at + dir;
    if (next >= 0 && next < chapters.length) return patch({ chapter: next });
    if (dir === 1) pickApp(apps[(apps.indexOf(app) + 1) % apps.length].slug);
    else patch({ chapter: chapters.length - 1 });
  };
  const byHand = (act: () => void) => {
    setPlaying(false);
    act();
  };

  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => step(1, true), ms);
    return () => clearTimeout(id);
  });

  const pair = box.width >= PAIR_WIDTH;
  const windowWidth = pair ? (box.width - BEZEL * 2) / (1 + PHONE_TO_WINDOW - OVERLAP) - BEZEL * 2 : box.width - BEZEL * 2;
  const phoneWidth = pair ? windowWidth * PHONE_TO_WINDOW : Math.min(300, (Math.min(box.viewport * 0.72, 660) * 390) / 844);

  const device = (form: Form) => {
    const shown = read(apps, slots[form]);
    const mine = picked.form === form;
    const width = form === "phone" ? phoneWidth : windowWidth;
    return (
      <Device
        key={form}
        app={shown.app}
        view={shown.view}
        chapter={shown.chapter}
        size={deviceSize(shown.app, width, pair ? undefined : Math.min(600, box.viewport * 0.68))}
        auto={mine && auto}
        live={near && pageLoaded}
        onInteract={() => byHand(() => pickApp(shown.app.slug))}
        className={pair && form === "phone" ? "absolute right-0 bottom-0" : pair ? "mb-14" : "mx-auto"}
      />
    );
  };

  return (
    <section id="apps" ref={section} aria-label={text.label} className="apps">
      <div ref={boxRef} id="app-stage" role="tabpanel" aria-labelledby={`app-tab-${app.slug}`} className="relative">
        {box.width > 0 && (pair ? [device("desktop"), device("phone")] : device(picked.form))}
      </div>

      <div className="apps-console" data-solid="box">
        <AppTabs apps={apps} picked={app} onPick={(slug) => byHand(() => (setAuto(false), pickApp(slug)))} />

        <div className="grid gap-x-12 gap-y-6 p-5 sm:p-7 lg:grid-cols-2">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={app.slug} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              <h2 className="site-h3">{app.name}</h2>
              <p className="mt-1 text-sm text-site-faint">
                {app.platforms.join(", ")}
                {app.soon && ` · ${text.soon}`}
              </p>
              <p className="site-body mt-3 max-w-[34rem] lg:min-h-[5.1em]">{app.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {app.action && (
                  <a href={app.action.href} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
                    {text.actions[app.action.kind]} <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                )}
                {app.repo && (
                  <a href={`https://github.com/${GITHUB_USER}/${app.repo}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                    <Github className="size-4" aria-hidden /> GitHub
                  </a>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex min-w-0 flex-col justify-between gap-5">
            <div>
              <div className="flex items-center gap-1">
                <div className="min-w-0 flex-1" aria-live={running ? "off" : "polite"}>
                  <p className="truncate font-semibold">
                    {chapter.title}
                    <span className="ml-2 text-sm font-normal text-site-faint tabular-nums">
                      {at + 1} / {chapters.length}
                    </span>
                  </p>
                </div>
                <button type="button" onClick={() => byHand(() => step(-1))} aria-label={text.previousScreen} className="site-icon-button">
                  <ChevronLeft className="size-[18px]" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!playing) step(1, true);
                    setPlaying(!playing);
                  }}
                  aria-label={playing ? text.pause : text.play}
                  className="site-icon-button"
                >
                  {playing ? <Pause className="size-[18px]" aria-hidden /> : <Play className="size-[18px]" aria-hidden />}
                </button>
                <button type="button" onClick={() => byHand(() => step(1))} aria-label={text.nextScreen} className="site-icon-button">
                  <ChevronRight className="size-[18px]" aria-hidden />
                </button>
              </div>
              <p className="min-h-[2.8em] max-w-[30rem] text-[15px] leading-snug text-site-muted">{chapter.note}</p>
              <span className="mt-3 block h-[3px] overflow-hidden rounded-full bg-site-line" aria-hidden>
                <motion.span
                  key={`${app.slug}-${view.platform}-${at}-${running}`}
                  className="block h-full origin-left rounded-full bg-site-accent"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: running ? 1 : 0 }}
                  transition={{ duration: running ? ms / 1000 : 0, ease: "linear" }}
                />
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <ol className="-ml-1.5 flex flex-wrap gap-0.5" aria-label={text.screens(app.name)}>
                {chapters.map((c, i) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => byHand(() => (setAuto(false), patch({ chapter: i })))}
                      aria-current={i === at || undefined}
                      aria-label={`${i + 1}. ${c.title}`}
                      title={c.title}
                      className="apps-screen"
                    >
                      <c.icon className="size-[18px]" aria-hidden />
                    </button>
                  </li>
                ))}
              </ol>
              {app.views.length > 1 && (
                <div className="flex gap-0.5 rounded-full bg-site-ink/[0.07] p-1" role="group" aria-label={text.platform}>
                  {app.views.map((v, i) => (
                    <button key={v.platform} type="button" aria-pressed={v === view} onClick={() => patch({ view: i, chapter: 0 })} className="apps-platform">
                      {v.platform}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Every app as a tab; the row scrolls sideways and shows its arrows only when it does not fit. */
function AppTabs({ apps, picked, onPick }: { apps: AppEntry[]; picked: AppEntry; onPick: (slug: string) => void }) {
  const text = useContent().apps;
  const row = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ left: false, right: false });
  const reduce = useReducedMotion();
  const behavior = reduce ? "auto" : "smooth";

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const update = () => setEdge({ left: el.scrollLeft > 4, right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      resize.disconnect();
    };
  }, []);

  // keep the picked tab in sight without moving the page itself
  useEffect(() => {
    const el = row.current;
    const tab = document.getElementById(`app-tab-${picked.slug}`);
    if (!el || !tab) return;
    const pad = 56;
    const end = tab.offsetLeft + tab.offsetWidth;
    if (tab.offsetLeft < el.scrollLeft + pad) el.scrollTo({ left: tab.offsetLeft - pad, behavior });
    else if (end > el.scrollLeft + el.clientWidth - pad) el.scrollTo({ left: end - el.clientWidth + pad, behavior });
  }, [picked.slug, behavior]);

  const onKey = (e: KeyboardEvent) => {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!move) return;
    e.preventDefault();
    const next = apps[(apps.indexOf(picked) + move + apps.length) % apps.length];
    onPick(next.slug);
    document.getElementById(`app-tab-${next.slug}`)?.focus();
  };

  const arrow = (dir: 1 | -1) => (
    <button
      type="button"
      onClick={() => row.current?.scrollBy({ left: dir * row.current.clientWidth * 0.6, behavior })}
      disabled={dir === 1 ? !edge.right : !edge.left}
      aria-label={dir === 1 ? text.moreApps : text.previousApps}
      className="site-icon-button shrink-0 disabled:opacity-30"
    >
      {dir === 1 ? <ChevronRight className="size-[18px]" aria-hidden /> : <ChevronLeft className="size-[18px]" aria-hidden />}
    </button>
  );
  const scrolls = edge.left || edge.right;

  return (
    <div className="flex items-center gap-1 border-b border-site-line p-2">
      {scrolls && arrow(-1)}
      <div
        ref={row}
        role="tablist"
        aria-label={text.label}
        onKeyDown={onKey}
        className="relative flex min-w-0 flex-1 gap-0.5 overflow-x-auto p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ maskImage: `linear-gradient(to right, ${edge.left ? "transparent, #000 32px" : "#000"}, ${edge.right ? "#000 calc(100% - 32px), transparent" : "#000"})` }}
      >
        {apps.map((a) => {
          const active = a === picked;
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
              onClick={() => onPick(a.slug)}
              className="apps-tab"
            >
              {active && <motion.span layoutId="app-tab-mark" aria-hidden className="apps-tab-mark" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 34 }} />}
              <Icon className="size-3.5 opacity-60" aria-hidden />
              {a.name}
            </button>
          );
        })}
      </div>
      {scrolls && arrow(1)}
    </div>
  );
}
