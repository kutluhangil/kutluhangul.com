import { useEffect, lazy, Suspense } from "react";
import { Switch, Route, Redirect, useLocation, useParams } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import Home from "./pages/Home";
import { ThemeProvider } from "./components/theme";
import { LanguageProvider } from "./lib/i18n";

// secondary routes are split out of the initial bundle
const Work = lazy(() => import("./pages/Work"));
const About = lazy(() => import("./pages/About"));
const CaseFile = lazy(() => import("./pages/CaseFile"));
const Blog = lazy(() => import("./pages/Blog"));
const Now = lazy(() => import("./pages/Now"));
const Uses = lazy(() => import("./pages/Uses"));
const NotFound = lazy(() => import("./pages/not-found"));

/** Home page sections that moved to a page of their own; old links keep working. */
const MOVED: Record<string, string> = { files: "/work", toolkit: "/about", certificate: "/about", notes: "/blog" };

/** The old GitHub pages now live in the case files. */
function WorkshopRepoRedirect() {
  const { name } = useParams<{ name: string }>();
  return <Redirect to={`/work/${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`} replace />;
}

const sectionInAddress = () => decodeURIComponent(window.location.hash.slice(1));

/** New pages start at the top; links like /#work scroll to their section once it has rendered. */
function useScrollOnNavigate() {
  const [location, navigate] = useLocation();
  useEffect(() => {
    const id = sectionInAddress();
    if (!id) {
      window.scrollTo(0, 0);
      return;
    }
    if (location === "/" && MOVED[id]) return navigate(MOVED[id], { replace: true });
    let tries = 0;
    const seek = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView();
      else if (tries++ < 60) requestAnimationFrame(seek);
    };
    seek();
  }, [location, navigate]);

  // a link to a section of the page already open changes only the hash; wouter announces it with this event
  useEffect(() => {
    const jump = () => document.getElementById(sectionInAddress())?.scrollIntoView();
    window.addEventListener("pushState", jump);
    return () => window.removeEventListener("pushState", jump);
  }, []);
}

function Pages() {
  useScrollOnNavigate();
  return (
    <Suspense fallback={<div className="min-h-svh" aria-hidden />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/work" component={Work} />
        <Route path="/work/:slug" component={CaseFile} />
        <Route path="/about" component={About} />
        <Route path="/blog" component={Blog} />
        <Route path="/now" component={Now} />
        <Route path="/uses" component={Uses} />
        <Route path="/workshop">
          <Redirect to="/work" replace />
        </Route>
        <Route path="/workshop/:name" component={WorkshopRepoRedirect} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <LanguageProvider>
          <Pages />
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
