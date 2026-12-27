import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { ArrowUpRight, ChevronDown, Linkedin } from "lucide-react";
import { SectionHead } from "@/components/site/SectionHead";
import { profile } from "@/data/profile";
import { Rich, useContent } from "@/lib/i18n";

/** The feed is Elfsight's LinkedIn widget; what it shows is set in the Elfsight account. */
const WIDGET = "elfsight-app-f03bc397-e161-4707-925a-5655ca21777d";
const PLATFORM = "https://elfsightcdn.com/platform.js";
const GIVE_UP_MS = 15_000;
/** The page has to rest this long first: a feed that resizes under a moving page would throw off a jump to the contact form. */
const REST_MS = 300;

/** The widget draws itself in an open shadow root, so the site's colours and fonts can follow it in. */
const SKIN = `
  * { font-family: var(--site-font) !important; }
  .es-widget-title-container { display: none !important; }
  [class*="CardContainer"] { background: rgb(var(--site-card)) !important; border: 1px solid rgb(var(--site-line)) !important; border-radius: 20px !important; }
  [class*="CardContainer"] :is(.es-text-shortener, [class*="User__"], [class*="Text__"], [class*="Counter"], [class*="Share"], button, a) { color: rgb(var(--site-ink)) !important; }
  [class*="CardContainer"] .es-icon-svg path { fill: currentColor !important; }
  [class*="Counters__"], .es-share-button { color: rgb(var(--site-muted)) !important; }
  [class*="CardContainer"] :is([class*="Counters__"], .es-share-button) .es-icon-svg path { fill: rgb(var(--site-muted)) !important; }
  [class*="CardContainer"] .es-icon-svg [data-src*="sources-linkedin"] path { fill: rgb(var(--site-accent)) !important; }
  .es-card-actions-block-divider { background: rgb(var(--site-line)) !important; border-color: rgb(var(--site-line)) !important; }
  [class*="User__Caption"], [class*="User__Caption"] * { color: rgb(var(--site-muted)) !important; }
  [class*="CardContainer"] .es-text-shortener a, .es-text-shortener-control { color: rgb(var(--site-accent)) !important; }
`;

function loadPlatform(onError: () => void) {
  const found = document.querySelector<HTMLScriptElement>(`script[src="${PLATFORM}"]`);
  if (found) return;
  const script = document.createElement("script");
  script.src = PLATFORM;
  script.async = true;
  script.onerror = () => {
    script.remove(); // so that a later visit to the page tries again
    onError();
  };
  document.head.append(script);
}

export function LinkedInSection() {
  const { linkedin: text } = useContent();
  const section = useRef<HTMLElement>(null);
  const feed = useRef<HTMLDivElement>(null);
  const near = useInView(section, { once: true, margin: "600px 0px" });
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  const [open, setOpen] = useState(false);
  const [held, setHeld] = useState(false);

  // nothing is asked of Elfsight until the visitor is close to the feed
  useEffect(() => {
    if (!near) return;
    const fail = () => {
      // already scrolled past: keep the height, or what the visitor is reading would jump
      setHeld(section.current!.getBoundingClientRect().top < 0);
      setState("failed");
    };
    let rest: ReturnType<typeof setTimeout>;
    let started = Infinity;
    const load = () => {
      window.removeEventListener("scroll", wait);
      started = Date.now();
      loadPlatform(fail);
    };
    const wait = () => {
      clearTimeout(rest);
      rest = setTimeout(load, REST_MS);
    };
    window.addEventListener("scroll", wait, { passive: true });
    wait();
    const look = setInterval(() => {
      const root = [...(feed.current?.querySelectorAll("*") ?? [])].find((el) => el.shadowRoot?.querySelector('[class*="CardContainer"]'))?.shadowRoot;
      if (root) {
        const skin = document.createElement("style");
        skin.textContent = SKIN;
        root.append(skin);
        setState("ready");
      } else if (Date.now() - started > GIVE_UP_MS) fail();
      else return;
      clearInterval(look);
    }, 200);
    return () => {
      clearTimeout(rest);
      window.removeEventListener("scroll", wait);
      clearInterval(look);
    };
  }, [near]);

  return (
    <section ref={section} id="linkedin" className="site-gutter pb-[clamp(48px,7vw,88px)]" aria-label={text.label}>
      <div className="flex flex-wrap items-end justify-between gap-6" data-solid="box">
        <SectionHead title={<Rich text={text.title} />} intro={text.intro} />
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
          <Linkedin className="size-4" aria-hidden /> {text.follow} <ArrowUpRight className="size-4" aria-hidden />
        </a>
      </div>

      {state === "failed" ? (
        <p data-solid="box" className={`site-card site-body mt-8 grid place-items-center p-6 text-center ${held ? "h-[628px]" : ""}`}>{text.failed}</p>
      ) : (
        <>
          <div data-solid="box" className="linkedin-feed" data-state={state} data-open={open || undefined}>
            {state === "loading" && <p className="site-body absolute inset-0 grid place-items-center">{text.loading}</p>}
            {/* React must never touch what the widget puts in here */}
            <div ref={feed} dangerouslySetInnerHTML={{ __html: `<div class="${WIDGET}"></div>` }} />
          </div>
          <p className={`mt-6 text-center ${state === "ready" ? "" : "invisible"}`}>
            <button type="button" className="btn btn-ghost" aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? text.less : text.more} <ChevronDown className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
            </button>
          </p>
        </>
      )}
    </section>
  );
}
