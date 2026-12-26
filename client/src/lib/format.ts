import type { Lang } from "@/lib/i18n";

const LOCALE: Record<Lang, string> = { en: "en-GB", tr: "tr-TR" };

/** Dates on the site are short: "Nov 2026", "28 Nov 2026"; in Turkish "Kas 2026", "28 Kas 2026". */
export const monthYear = (iso: string, lang: Lang) => new Date(iso).toLocaleDateString(LOCALE[lang], { month: "short", year: "numeric" });
export const dayMonthYear = (iso: string, lang: Lang) =>
  new Date(iso).toLocaleDateString(LOCALE[lang], { day: "numeric", month: "short", year: "numeric" });
export const wholeNumber = (n: number, lang: Lang) => n.toLocaleString(LOCALE[lang]);
export const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
