import { Fragment, createContext, useContext, useEffect, type ReactNode } from "react";
import { Router, useLocation, useSearch } from "wouter";
import { en, type Content } from "@/data/content.en";
import { tr } from "@/data/content.tr";
import { profile } from "@/data/profile";

export type Lang = "en" | "tr";

const CONTENT: Record<Lang, Content> = { en, tr };
const ORIGIN = "https://www.kutluhangul.com";
const STORAGE_KEY = "portfolio-lang";
const LangContext = createContext<Lang>("en");

/** Turkish pages live under /tr, English ones at the root. index.html sends a first visit to the right one. */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [path] = useLocation();
  const lang: Lang = /^\/tr(\/|$)/.test(path) ? "tr" : "en";
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return (
    <LangContext.Provider value={lang}>
      <Router base={lang === "tr" ? "/tr" : ""}>{children}</Router>
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
export const useContent = () => CONTENT[useLang()];

/** The address of this same page in the other language; "~" steps out of the current one. */
export function useOtherLanguage() {
  const lang = useLang();
  const [path] = useLocation();
  const other: Lang = lang === "tr" ? "en" : "tr";
  const search = useSearch();
  const page = path === "/" ? "" : path;
  return { other, href: (other === "tr" ? `~/tr${page}` : `~${page || "/"}`) + (search && `?${search}`) };
}

export function rememberLanguage(lang: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // The address still carries the language when storage is blocked.
  }
}

/** The tab title, the description and the addresses search engines read. Without a title it is the home page. */
export function usePageMeta(title?: string) {
  const lang = useLang();
  const content = useContent();
  const [path] = useLocation();
  useEffect(() => {
    document.title = title ? `${title} · ${profile.name}` : `${profile.name} — ${content.role}`;
    document.querySelector<HTMLMetaElement>('meta[name="description"]')!.content = content.description;
    const page = path === "/" ? "" : path;
    const address = { en: `${ORIGIN}${page || "/"}`, tr: `${ORIGIN}/tr${page}` };
    link("canonical").href = address[lang];
    link("alternate", "en").href = address.en;
    link("alternate", "tr").href = address.tr;
  }, [title, lang, content, path]);
}

function link(rel: string, hreflang?: Lang) {
  const found = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]${hreflang ? `[hreflang="${hreflang}"]` : ""}`);
  if (found) return found;
  const made = document.createElement("link");
  made.rel = rel;
  if (hreflang) made.hreflang = hreflang;
  return document.head.appendChild(made);
}

/** Titles from the content files: *word* is emphasis, ==words== is the marker, \n breaks the line. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*|==[^=]+==|\n)/).map((part, i) => {
    if (part === "\n") return <br key={i} />;
    if (part.startsWith("==")) return <span key={i} className="site-mark">{part.slice(2, -2)}</span>;
    if (part.startsWith("*")) return <em key={i}>{part.slice(1, -1)}</em>;
    return <Fragment key={i}>{part}</Fragment>;
  });
  return <>{parts}</>;
}
