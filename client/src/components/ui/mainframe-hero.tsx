// Adapted from Jainil's Mainframe Hero (MIT): https://docs.21st.dev/@Jainil/components/mainframe-hero
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowDown, ArrowDownRight, Check, Copy, Menu } from "lucide-react";
import { motion, useReducedMotion, useSpring, useTransform } from "motion/react";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

type HeroLink = { label: string; href: string };

export interface MainframeHeroProps {
  brandName: string;
  email: string;
  role: string;
  headline: [string, string];
  promptText: string;
  navigation: HeroLink[];
  primary: HeroLink;
  secondary: HeroLink;
}

function Typewriter({ text }: { text: string }) {
  const reducedMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setCount(index);
      if (index >= text.length) window.clearInterval(timer);
    }, 27);
    return () => window.clearInterval(timer);
  }, [reducedMotion, text]);

  return (
    <p className="mainframe-prompt">
      <span className="sr-only">{text}</span>
      <span aria-hidden className="invisible">{text}</span>
      <span aria-hidden>{reducedMotion ? text : text.slice(0, count)}</span>
    </p>
  );
}

const EYES = [
  [36.8, 37.45],
  [64.7, 37.65],
] as const;
const SPRING = { stiffness: 340, damping: 28, mass: 0.7 };

export function MainframeHero({
  brandName, email, role, headline, promptText, navigation, primary, secondary,
}: MainframeHeroProps) {
  const portrait = useRef<HTMLDivElement>(null);
  const menuDestination = useRef<HTMLElement | null>(null);
  const [portraitReady, setPortraitReady] = useState(false);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const reducedMotion = useReducedMotion();
  const gazeX = useSpring(0, SPRING);
  const gazeY = useSpring(0, SPRING);
  const x = useTransform(gazeX, (value) => `${value * 44}%`);
  const y = useTransform(gazeY, (value) => `${value * 38}%`);

  function follow(event: PointerEvent<HTMLElement>) {
    if (!portrait.current || reducedMotion || event.pointerType !== "mouse") return;
    const rect = portrait.current.getBoundingClientRect();
    const eyeLine = (EYES[0][1] + EYES[1][1]) / 200;
    const horizontal = (event.clientX - rect.left - rect.width / 2) / (rect.width * 0.38);
    const vertical = (event.clientY - rect.top - rect.height * eyeLine) / (rect.height * 0.24);
    const distance = Math.max(1, Math.hypot(horizontal, vertical));
    gazeX.set(horizontal / distance);
    gazeY.set(vertical / distance);
  }

  function centerGaze() {
    gazeX.set(0);
    gazeY.set(0);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  }

  useEffect(() => {
    if (copyStatus === "idle") return;
    const timer = window.setTimeout(() => setCopyStatus("idle"), 2200);
    return () => window.clearTimeout(timer);
  }, [copyStatus]);

  return (
    <section
      id="top"
      aria-labelledby="mainframe-title"
      className="mainframe-hero"
      onPointerMove={follow}
      onPointerLeave={centerGaze}
    >
      <div ref={portrait} className="mainframe-portrait" aria-hidden="true">
        <img
          src="/hero/orange-portrait.webp"
          alt=""
          width={1024}
          height={1536}
          fetchPriority="high"
          onLoad={() => setPortraitReady(true)}
        />
        {portraitReady && EYES.map(([left, top]) => (
          <span className="mainframe-eye" key={left} style={{ left: `${left}%`, top: `${top}%` }}>
            <motion.span className="mainframe-iris" style={reducedMotion ? undefined : { x, y }} />
          </span>
        ))}
      </div>

      <header className="mainframe-nav">
        <a className="mainframe-brand" href="#top">{brandName}</a>
        <nav className="mainframe-desktop-nav" aria-label="Main">
          {navigation.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
        <Sheet>
          <SheetTrigger asChild>
            <button className="mainframe-menu" type="button" aria-label="Open navigation">
              <Menu size={20} aria-hidden />
            </button>
          </SheetTrigger>
          <SheetContent
            aria-describedby={undefined}
            className="mainframe-sheet"
            onCloseAutoFocus={(event) => {
              const destination = menuDestination.current;
              menuDestination.current = null;
              if (!destination) return;
              event.preventDefault();
              // The sheet releases its scroll lock as it unmounts.
              requestAnimationFrame(() => {
                destination.tabIndex = -1;
                destination.focus({ preventScroll: true });
                destination.scrollIntoView();
              });
            }}
          >
            <SheetTitle>Explore</SheetTitle>
            <nav aria-label="Mobile navigation" className="mt-6 grid">
              {navigation.map((link) => (
                <SheetClose key={link.href} asChild>
                  <a
                    className="nb-focus border-b border-nb-rule py-4 text-lg font-semibold"
                    href={link.href}
                    onClick={() => {
                      if (link.href.startsWith("#")) {
                        menuDestination.current = document.getElementById(link.href.slice(1));
                      }
                    }}
                  >
                    {link.label}
                  </a>
                </SheetClose>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </header>

      <div className="mainframe-copy">
        <p className="mainframe-role"><span aria-hidden />{role}</p>
        <h1 id="mainframe-title" className="mainframe-heading">
          {headline[0]} <em>{headline[1]}</em>
        </h1>
        <Typewriter key={promptText} text={promptText} />

        <div className="mainframe-actions">
          <a className="mainframe-pill mainframe-primary" href={primary.href}>
            {primary.label} <ArrowDownRight size={18} aria-hidden />
          </a>
          <a className="mainframe-pill" href={secondary.href}>{secondary.label}</a>
          <button className="mainframe-pill mainframe-copy-email" type="button" onClick={copyEmail}>
            {copyStatus === "copied" ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
            Copy email
          </button>
        </div>
        <span className="sr-only" role="status">
          {copyStatus === "copied" ? "Email copied." : copyStatus === "failed" ? "Couldn’t copy. Use the Contact link to email me." : ""}
        </span>
        {copyStatus !== "idle" && (
          <p aria-hidden className="mainframe-copy-status">
            {copyStatus === "copied" ? "Email copied." : "Couldn’t copy. The email is in Contact."}
          </p>
        )}
      </div>

      <a className="mainframe-scroll" href={primary.href} aria-label={primary.label}>
        <ArrowDown size={19} aria-hidden />
      </a>
    </section>
  );
}
