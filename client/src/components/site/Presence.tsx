import { useEffect, useState } from "react";
import { wholeNumber } from "@/lib/format";
import { useContent, useLang } from "@/lib/i18n";

type Counts = { online: number; views: number };

// one id per browser tab, so each open tab counts once
function tabId() {
  try {
    const key = "kg_presence_id";
    const id = sessionStorage.getItem(key) ?? crypto.randomUUID();
    sessionStorage.setItem(key, id);
    return id;
  } catch {
    return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }
}

/** Live readers and total visits from `/api/presence`; renders nothing until it answers. */
export function Presence() {
  const lang = useLang();
  const { presence } = useContent().footer;
  const [counts, setCounts] = useState<Counts | null>(null);

  useEffect(() => {
    const id = tabId();
    let alive = true;
    const ping = async (first: boolean) => {
      try {
        const res = await fetch(`/api/presence?id=${encodeURIComponent(id)}${first ? "&count=1" : ""}`, { cache: "no-store" });
        if (res.ok && alive) setCounts((await res.json()) as Counts);
      } catch {
        /* the footer stays quiet when the counter is away */
      }
    };
    ping(true);
    const beat = setInterval(() => ping(false), 15_000);
    return () => {
      alive = false;
      clearInterval(beat);
    };
  }, []);

  if (!counts) return null;
  return (
    <p className="flex items-center gap-2">
      <span className="relative flex size-2" aria-hidden>
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-site-live opacity-60" />
        <span className="relative inline-flex size-2 rounded-full bg-site-live" />
      </span>
      {presence(counts.online, wholeNumber(counts.views, lang))}
    </p>
  );
}
