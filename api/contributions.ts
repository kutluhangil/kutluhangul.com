// The public contribution calendar, as one count per day (oldest first, last = today). Read from
// GitHub's own calendar fragment, so no token is needed. The CDN keeps it for six hours.
// Self-contained on purpose: Vercel's Node runtime does not resolve the client's path aliases.

const USER = "kutluhangil";

export type Contributions = { days: { date: string; count: number }[] };

export async function fetchContributions(): Promise<Contributions> {
  const res = await fetch(`https://github.com/users/${USER}/contributions`, {
    headers: { "User-Agent": "kutluhangul.com", Accept: "text/html" },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`GitHub ${res.status}`);
  const html = await res.text();

  const dateById = new Map<string, string>();
  for (const m of html.matchAll(/<td\b[^>]*>/g)) {
    const date = /data-date="(\d{4}-\d{2}-\d{2})"/.exec(m[0])?.[1];
    const id = /\bid="([^"]+)"/.exec(m[0])?.[1];
    if (date && id) dateById.set(id, date);
  }
  const counts = new Map<string, number>();
  for (const m of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const date = dateById.get(m[1]);
    if (date) counts.set(date, Number(/^(\d[\d,]*) contribution/.exec(m[2])?.[1]?.replace(/,/g, "") ?? 0));
  }
  if (dateById.size === 0) throw new Error("calendar not found");

  const days = [...dateById.values()].sort().map((date) => ({ date, count: counts.get(date) ?? 0 }));
  return { days };
}

export default async function handler(_req: any, res: any) {
  try {
    const data = await fetchContributions();
    res.setHeader("Cache-Control", "public, s-maxage=21600, stale-while-revalidate=604800");
    res.status(200).json(data);
  } catch (err) {
    res.setHeader("Cache-Control", "no-store");
    res.status(502).json({ error: (err as Error).message });
  }
}
