import { createRoot } from "react-dom/client";
import "@fontsource-variable/albert-sans/wght.css";
import "@fontsource-variable/geist/wght.css";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/source-serif-4/opsz.css";
import "@fontsource-variable/source-serif-4/opsz-italic.css";
import App from "./App";
import "./index.css";
import "./styles/header.css";
import "./styles/home.css";
import "./styles/footer.css";
import "./styles/theme-shift.css";

// A tab left open across a deploy asks for files that are gone: load the new version, but never in a loop.
window.addEventListener("vite:preloadError", () => {
  const last = Number(sessionStorage.getItem("reloaded-at"));
  if (Date.now() - last < 15_000) return;
  sessionStorage.setItem("reloaded-at", String(Date.now()));
  window.location.reload();
});

createRoot(document.getElementById("root")!).render(<App />);
