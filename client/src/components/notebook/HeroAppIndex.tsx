import { APPS } from "@/data/apps";
import { pickApp } from "@/lib/app-pick";

const SHORT: Record<string, string> = { macOS: "Mac", Windows: "Win", Linux: "Linux", iOS: "iOS", Android: "Android" };

/** The hero's right half: an index of the apps, like the contents page of a notebook. Each line opens its app below. */
export function HeroAppIndex({ onPick }: { onPick?: () => void }) {
  return (
    <nav aria-label="Apps" className="ml-auto w-full max-w-[25rem]">
      <p className="nb-label">Apps · pick one, it opens below</p>
      <ol className="mt-5 border-t border-nb-rule">
        {APPS.map((a, i) => (
          <li key={a.slug}>
            <a
              href="#apps"
              data-cursor="cta"
              onClick={() => {
                pickApp(a.slug);
                onPick?.();
              }}
              className="nb-focus group relative isolate flex items-baseline gap-3 border-b border-nb-rule py-[clamp(6px,1.1svh,11px)] text-[15px]"
            >
              <span aria-hidden className="absolute inset-y-1 -inset-x-2 -z-10 origin-left scale-x-0 -skew-x-6 bg-nb-highlight/45 transition-transform duration-300 ease-out group-hover:scale-x-100" />
              <span className="w-6 text-xs text-nb-label tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-bold">{a.name}</span>
              <span aria-hidden className="min-w-4 flex-1 -translate-y-1 border-b border-dotted border-nb-rule" />
              <span className="text-xs text-nb-muted">{a.soon ? "soon" : a.platforms.map((p) => SHORT[p]).join(" · ")}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
