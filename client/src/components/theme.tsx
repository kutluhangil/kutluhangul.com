import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "portfolio-theme";
const ThemeContext = createContext<{ theme: Theme; toggle: () => void }>({ theme: "light", toggle: () => {} });

export const useTheme = () => useContext(ThemeContext).theme;

export function ThemeProvider({ children }: { children: ReactNode }) {
  // index.html has already picked the theme, so the first paint is the right one
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme === "dark" ? "dark" : "light"));

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (meta) meta.content = theme === "dark" ? "#030014" : "#fbf9f3";
  }, [theme]);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The choice still holds for this visit when storage is blocked.
    }
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.startViewTransition(() => flushSync(() => setTheme(next)));
    } else setTheme(next);
  };

  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
}

export function ThemeToggle() {
  const { theme, toggle } = useContext(ThemeContext);
  const Icon = theme === "dark" ? Sun : Moon;
  return (
    <button type="button" onClick={toggle} aria-label={`Switch to the ${theme === "dark" ? "light" : "dark"} theme`} className="site-icon-button">
      <Icon className="size-[18px]" aria-hidden />
    </button>
  );
}
