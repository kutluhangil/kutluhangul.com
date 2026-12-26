import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";
import { useContent } from "@/lib/i18n";

export type Theme = "light" | "dark";

const STORAGE_KEY = "portfolio-theme";
const ThemeContext = createContext<{ theme: Theme; toggle: (from: HTMLElement) => void }>({ theme: "light", toggle: () => {} });

export const useTheme = () => useContext(ThemeContext).theme;

export function ThemeProvider({ children }: { children: ReactNode }) {
  // index.html has already picked the theme, so the first paint is the right one
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme === "dark" ? "dark" : "light"));

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (meta) meta.content = theme === "dark" ? "#030014" : "#fbf9f3";
  }, [theme]);

  const toggle = (from: HTMLElement) => {
    if (document.documentElement.dataset.shift) return; // the last change is still playing
    const next = theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The choice still holds for this visit when storage is blocked.
    }
    shift(next, from, () => flushSync(() => setTheme(next)));
  };

  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
}

/**
 * Night: a black hole opens at the button and pulls the day into it. Day: the sun comes up from the bottom edge.
 * The motion is in styles/theme-shift.css; browsers without view transitions just change.
 */
function shift(next: Theme, from: HTMLElement, change: () => void) {
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return change();

  const root = document.documentElement;
  const button = from.getBoundingClientRect();
  const { clientWidth: width, clientHeight: height } = root;
  const [x, y] = next === "dark" ? [button.left + button.width / 2, button.top + button.height / 2] : [width / 2, height];
  const reach = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));
  root.style.setProperty("--shift-x", `${x}px`);
  root.style.setProperty("--shift-y", `${y}px`);
  root.style.setProperty("--shift-reach", `${reach}`);
  root.dataset.shift = next;

  const edge = document.createElement("div");
  edge.className = "theme-edge";
  const transition = document.startViewTransition(() => {
    change();
    document.body.append(edge);
  });
  transition.ready.catch(() => {}); // skipped, as in a hidden tab: the theme has changed all the same
  transition.finished.finally(() => {
    edge.remove();
    delete root.dataset.shift;
  });
}

export function ThemeToggle() {
  const { theme, toggle } = useContext(ThemeContext);
  const { nav } = useContent();
  const Icon = theme === "dark" ? Sun : Moon;
  return (
    <button type="button" onClick={(e) => toggle(e.currentTarget)} aria-label={theme === "dark" ? nav.toLight : nav.toDark} className="site-icon-button">
      <Icon key={theme} className="theme-icon size-[18px]" aria-hidden />
    </button>
  );
}
