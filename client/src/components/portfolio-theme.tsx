import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from "react";
import { Circle, Sun } from "lucide-react";

type Theme = "light" | "orange";

const STORAGE_KEY = "portfolio-theme";
const ThemeContext = createContext<Theme>("light");

export function usePortfolioTheme() {
  return useContext(ThemeContext);
}

function savedTheme(): Theme {
  try {
    return localStorage.getItem(STORAGE_KEY) === "orange" ? "orange" : "light";
  } catch {
    return "light";
  }
}

export function PortfolioTheme({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(savedTheme);

  useLayoutEffect(() => {
    document.documentElement.dataset.portfolioTheme = theme;
    const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (themeColor) themeColor.content = theme === "orange" ? "#25172b" : "#f1ebe1";
  }, [theme]);

  function choose(next: Theme) {
    if (next === theme) return;
    setTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The selection still works for this visit when storage is blocked.
    }
  }

  return (
    <ThemeContext.Provider value={theme}>
      {children}
      <div className="portfolio-theme" role="group" aria-label="Color theme">
        <button type="button" aria-pressed={theme === "light"} onClick={() => choose("light")}>
          <Sun size={14} aria-hidden /> Light
        </button>
        <button type="button" aria-pressed={theme === "orange"} onClick={() => choose("orange")}>
          <Circle size={12} fill="currentColor" aria-hidden /> Orange
        </button>
      </div>
    </ThemeContext.Provider>
  );
}
