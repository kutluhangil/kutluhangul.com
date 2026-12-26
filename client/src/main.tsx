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

createRoot(document.getElementById("root")!).render(<App />);
