// Adapted from Jainil's Mainframe Hero (MIT): https://docs.21st.dev/@Jainil/components/mainframe-hero
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Check, Copy, Menu } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { HeroAppIndex } from "@/components/notebook/HeroAppIndex";
import { profile } from "@/data/content";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const navigation = [
  { label: "Apps", href: "#apps" },
  { label: "Work", href: "#work" },
  { label: "Case files", href: "#files" },
  { label: "About", href: "#about" },
];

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
    }, 38);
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

// The clip turns left to right at 24 fps. Seek to the latest pointer position
// after each decoded frame so rapid reversals never queue stale seeks.
export function MainframeHero() {
  const video = useRef<HTMLVideoElement>(null);
  const target = useRef(0.42);
  const [appsOpen, setAppsOpen] = useState(false);
  const menuDestination = useRef<HTMLElement | null>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const reducedMotion = useReducedMotion();

  function seek() {
    const clip = video.current;
    if (!clip || clip.seeking || !Number.isFinite(clip.duration)) return;
    const time = target.current * (clip.duration - 1 / 24);
    if (Math.abs(time - clip.currentTime) > 1 / 48) clip.currentTime = time;
  }

  function follow(event: PointerEvent<HTMLElement>) {
    if (reducedMotion || !video.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    target.current = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    seek();
  }

  function focusDestination(event: Event) {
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
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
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
      onPointerDown={follow}
    >
      <video
        ref={video}
        className="mainframe-video"
        aria-hidden
        muted
        playsInline
        preload="auto"
        poster="/hero/mainframe.jpg"
        key={reducedMotion ? "still" : "scrub"}
        onLoadedMetadata={seek}
        onSeeked={seek}
      >
        {!reducedMotion && (
          <>
            <source src="/hero/mainframe.webm" type="video/webm" />
            <source src="/hero/mainframe.mp4" type="video/mp4" />
          </>
        )}
      </video>
      <header className="mainframe-nav">
        <a href="#top" className="mainframe-brand">{profile.name} <span aria-hidden>✳︎</span></a>
        <nav className="hidden md:block" aria-label="Main">
          {navigation.map((link, index) => (
            <span key={link.href}>
              {index > 0 && ", "}
              <a href={link.href}>{link.label}</a>
            </span>
          ))}
        </nav>
        <a className="hidden underline underline-offset-2 md:block" href="#contact">Get in touch</a>
        <Sheet>
          <SheetTrigger asChild>
            <button className="grid size-11 place-items-center md:hidden" type="button" aria-label="Open navigation">
              <Menu size={26} aria-hidden />
            </button>
          </SheetTrigger>
          <SheetContent
            aria-describedby={undefined}
            className="text-foreground"
            onCloseAutoFocus={focusDestination}
          >
            <SheetTitle>Explore</SheetTitle>
            <nav aria-label="Mobile navigation" className="mt-6 grid">
              {[...navigation, { label: "Contact", href: "#contact" }].map((link) => (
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
        <h1 id="mainframe-title">
          Hey there, I’m {profile.name}.<br />
          {profile.role} in Istanbul.
        </h1>
        <Typewriter text="I turn ideas into shipped software. What are we building together?" />
        <div className="mainframe-actions">
          <Sheet open={appsOpen} onOpenChange={setAppsOpen}>
            <SheetTrigger className="mainframe-pill">Explore my apps</SheetTrigger>
            <SheetContent
              aria-describedby={undefined}
              className="overflow-y-auto text-foreground"
              onCloseAutoFocus={focusDestination}
            >
              <SheetTitle className="sr-only">Choose an app</SheetTitle>
              <HeroAppIndex onPick={() => {
                menuDestination.current = document.getElementById("apps");
                setAppsOpen(false);
              }} />
            </SheetContent>
          </Sheet>
          <a className="mainframe-pill" href="#work">See my work</a>
          <a className="mainframe-pill" href="#contact">Send a brief hello</a>
          <a className="mainframe-pill" href={profile.cv} download>Download my CV</a>
          <button className="mainframe-pill mainframe-email" type="button" onClick={copyEmail} aria-label="Copy email">
            <span>{copyStatus === "copied" ? "Copied" : "Reach me"}: <u>{profile.email}</u></span>
            {copyStatus === "copied" ? <Check size={13} /> : <Copy size={13} />}
          </button>
        </div>
        <span className="absolute text-sm" role="status">
          {copyStatus === "copied" && <span className="sr-only">Email copied.</span>}
          {copyStatus === "failed" && "Couldn’t copy. Select the address above."}
        </span>
      </div>
    </section>
  );
}

export default MainframeHero;
