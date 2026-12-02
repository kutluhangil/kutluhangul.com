import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { AppEntry, AppView, Chapter } from "@/data/apps";

// Copies are drawn for these sizes and scaled to fit, like the Perde site's tour window.
const DESK = { w: 1200, h: 750 };
const SCREEN = { w: 390, h: 844 };
const BEZEL = 12;
const BAR = { ios: 50, android: 36 };
const MORPH = { type: "spring", stiffness: 80, damping: 17, mass: 1 } as const;
const EVOLVE_EASE = [0.65, 0, 0.35, 1] as const;

function useBoxSize<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [size, setSize] = useState({ width: 0, viewport: 0 });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => setSize({ width: el.clientWidth, viewport: window.innerHeight });
    read();
    const watch = new ResizeObserver(read);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  return [ref, size] as const;
}

/** The phone's own status bar, drawn above the copy so every app gets the same one. */
function StatusBar({ android, ink, bg }: { android: boolean; ink: "light" | "dark"; bg: string }) {
  const color = ink === "light" ? "#fff" : "#111";
  return (
    <div className="relative flex items-center justify-between font-sans font-semibold" style={{ height: android ? BAR.android : BAR.ios, background: bg, color, padding: android ? "0 22px" : "0 34px 0 44px", fontSize: android ? 14 : 16 }}>
      <span className="tabular-nums">9:41</span>
      {android ? (
        <span aria-hidden className="absolute top-[9px] left-1/2 size-[17px] -translate-x-1/2 rounded-full bg-black" />
      ) : (
        <span aria-hidden className="absolute top-[11px] left-1/2 h-[34px] w-[120px] -translate-x-1/2 rounded-full bg-black" />
      )}
      <svg width={android ? 52 : 68} height="13" viewBox="0 0 68 13" fill={color} aria-hidden>
        <rect x="0" y="8" width="3" height="5" rx="1" />
        <rect x="5" y="5.5" width="3" height="7.5" rx="1" />
        <rect x="10" y="3" width="3" height="10" rx="1" />
        <rect x="15" y="0.5" width="3" height="12.5" rx="1" />
        <path d="M30.5 3.2a9.6 9.6 0 0 1 12.8 0l-1.4 1.5a7.5 7.5 0 0 0-10 0zM33.3 6.3a5.5 5.5 0 0 1 7.2 0l-1.4 1.5a3.4 3.4 0 0 0-4.4 0zM36.9 9.3l1.9 2-1.9 2-1.9-2z" />
        <rect x="45.5" y="1" width="20" height="11" rx="3.2" fill="none" stroke={color} strokeOpacity=".45" />
        <rect x="47.3" y="2.8" width="15" height="7.4" rx="1.8" />
        <rect x="66.5" y="4.4" width="1.5" height="4.2" rx=".7" fillOpacity=".5" />
      </svg>
    </div>
  );
}

type FrameSize = { width: number; height: number; scale: number; fluid: boolean };

/** One running copy: the iframe at the size it was drawn for, scaled into the frame. */
function Copy({ app, view, size, onFrame }: { app: AppEntry; view: AppView; size: FrameSize; onFrame: (frame: HTMLIFrameElement | null) => void }) {
  const reduce = useReducedMotion();
  const [loaded, setLoaded] = useState(false);
  const ref = useRef<HTMLIFrameElement>(null);
  const phone = app.form === "phone";
  const android = view.os === "android";
  const bar = phone ? (android ? BAR.android : BAR.ios) : 0;

  const iframe = (
    <iframe
      ref={ref}
      src={view.src ?? app.src}
      title={`${app.name}, a working copy`}
      onLoad={() => {
        setLoaded(true);
        onFrame(ref.current);
      }}
      className="block border-0 bg-transparent"
      style={phone ? { width: SCREEN.w, height: SCREEN.h - bar } : size.fluid ? { width: "100%", height: "100%" } : { width: DESK.w, height: DESK.h }}
    />
  );

  return (
    <motion.div
      className="absolute inset-0"
      initial={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)", filter: "blur(18px) saturate(0) brightness(1.5)", opacity: 0.5 }}
      animate={
        loaded
          ? { zIndex: 1, clipPath: "inset(0% 0% 0% 0%)", filter: "blur(0px) saturate(1) brightness(1)", opacity: 1, transition: { duration: reduce ? 0.2 : 1.1, ease: EVOLVE_EASE } }
          : { zIndex: 1 }
      }
      exit={{ zIndex: 0, opacity: 0, filter: "blur(14px) brightness(1.8)", scale: 0.92, transition: { duration: 0.6, delay: 0.35 } }}
    >
      {phone ? (
        <div className="origin-top-left" style={{ width: SCREEN.w, height: SCREEN.h, transform: `scale(${size.scale})` }}>
          <StatusBar android={android} ink={app.bar?.ink ?? "dark"} bg={app.bar?.bg ?? "#fff"} />
          {iframe}
          {!android && <span aria-hidden className="pointer-events-none absolute bottom-2 left-1/2 h-[5px] w-[134px] -translate-x-1/2 rounded-full bg-current opacity-60" style={{ color: app.bar?.ink === "light" ? "#fff" : "#111" }} />}
        </div>
      ) : size.fluid ? (
        iframe
      ) : (
        <div className="origin-top-left" style={{ width: DESK.w, height: DESK.h, transform: `scale(${size.scale})` }}>
          {iframe}
        </div>
      )}
    </motion.div>
  );
}

/**
 * One window that becomes each app in turn, running a working copy of it. Picking another app morphs the frame
 * (a Mac window into a phone and back), a scan line sweeps down and the new copy resolves out of a blueprint grid.
 * Chapters reach the copy as a message, a hash route or a click done inside it.
 */
export function AppStage({ app, view, chapter, auto, live, onInteract }: { app: AppEntry; view: AppView; chapter: Chapter; auto: boolean; live: boolean; onInteract: () => void }) {
  const [boxRef, box] = useBoxSize<HTMLDivElement>();
  const reduce = useReducedMotion();
  const [frame, setFrame] = useState<{ el: HTMLIFrameElement | null; loaded: boolean }>({ el: null, loaded: false });
  const phone = app.form === "phone";
  const interact = useRef(onInteract);
  interact.current = onInteract;

  const wide = box.width >= 720;
  const deskScale = Math.min(1, box.width / DESK.w);
  const fluid = !phone && !wide && Boolean(app.fluid);
  const stageHeight = wide ? DESK.h * deskScale : phone ? Math.min(box.viewport * 0.74, 700) : fluid ? Math.min(640, box.viewport * 0.72) : DESK.h * deskScale;
  const phoneScale = Math.min(1, (stageHeight * 0.96) / (SCREEN.h + BEZEL * 2));
  const size: FrameSize = phone
    ? { width: (SCREEN.w + BEZEL * 2) * phoneScale, height: (SCREEN.h + BEZEL * 2) * phoneScale, scale: phoneScale, fluid: false }
    : { width: fluid ? box.width : DESK.w * deskScale, height: fluid ? stageHeight : DESK.h * deskScale, scale: deskScale, fluid };

  const copyKey = `${app.slug}:${view.src ?? app.src}`;
  const onFrame = useRef((el: HTMLIFrameElement | null) => setFrame({ el, loaded: true })).current;
  useEffect(() => setFrame({ el: null, loaded: false }), [copyKey]);

  // a click inside the copy hands it over to the visitor; same-origin, so the tour can listen in
  useEffect(() => {
    const win = frame.el?.contentWindow;
    if (!frame.loaded || !win) return;
    const hand = (e: Event) => e.isTrusted && interact.current();
    const kinds = ["pointerdown", "keydown", "wheel"] as const;
    kinds.forEach((k) => win.addEventListener(k, hand, { passive: true, capture: true }));
    return () => kinds.forEach((k) => win.removeEventListener(k, hand, { capture: true }));
  }, [frame]);

  useEffect(() => {
    const win = frame.el?.contentWindow;
    if (!frame.loaded || !win || !view.os) return;
    win.postMessage({ appTour: 1, perdeTour: 1, os: view.os }, location.origin);
  }, [frame, view.os]);

  useEffect(() => {
    const el = frame.el;
    const win = el?.contentWindow;
    if (!frame.loaded || !win || !el.contentDocument) return;
    if (chapter.hash) win.location.hash = chapter.hash;
    chapter.act?.(el.contentDocument);
    win.postMessage({ appTour: 1, perdeTour: 1, chapter: chapter.id, auto }, location.origin);
  }, [frame, chapter, auto]);

  return (
    <div
      ref={boxRef}
      id="app-stage"
      role="tabpanel"
      aria-label={`${app.name}, ${chapter.title}`}
      className="relative h-[clamp(320px,56svh,700px)] transition-[height] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
      style={box.width ? { height: stageHeight } : undefined}
    >
      {box.width > 0 && (
        <motion.div
          className="absolute top-1/2 left-1/2 overflow-hidden bg-[#0d0d0f] shadow-[0_50px_100px_-40px_rgba(20,16,12,0.7),0_0_0_1px_rgba(0,0,0,0.28)]"
          style={{ x: "-50%", y: "-50%" }}
          initial={false}
          animate={{ width: size.width, height: size.height, borderRadius: phone ? 54 * phoneScale + 6 : 16 * Math.max(deskScale, 0.6) }}
          transition={reduce ? { duration: 0 } : MORPH}
        >
          <motion.div
            className="absolute overflow-hidden"
            initial={false}
            animate={phone ? { inset: BEZEL * phoneScale, borderRadius: 44 * phoneScale } : { inset: 0, borderRadius: 0 }}
            transition={reduce ? { duration: 0 } : MORPH}
          >
            {!frame.loaded && <p className="absolute inset-0 grid place-items-center text-xs tracking-[0.14em] text-white/40 uppercase">Opening {app.name}…</p>}
            <AnimatePresence initial={false}>{live && <Copy key={copyKey} app={app} view={view} size={size} onFrame={onFrame} />}</AnimatePresence>

            {!reduce && (
              <motion.div key={`evolve-${app.slug}`} aria-hidden className="pointer-events-none absolute inset-0 z-20" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ delay: 1.1, duration: 0.5 }}>
                {/* the blueprint the new app is printed from */}
                <motion.div
                  className="absolute inset-0"
                  style={{ backgroundImage: "linear-gradient(rgba(255,174,33,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,174,33,0.35) 1px, transparent 1px)", backgroundSize: "24px 24px" }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.9, 0] }}
                  transition={{ duration: 1.3, ease: "easeInOut" }}
                />
                {/* the scan line, a bright edge with a glow trailing above it */}
                <motion.div
                  className="absolute inset-x-0 h-[34%]"
                  style={{ background: "linear-gradient(180deg, transparent, rgba(255,174,33,0.18) 70%, rgba(255,214,140,0.85) 99%, #fff)" }}
                  initial={{ top: "-36%" }}
                  animate={{ top: "102%" }}
                  transition={{ duration: 1.15, delay: 0.15, ease: EVOLVE_EASE }}
                />
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
