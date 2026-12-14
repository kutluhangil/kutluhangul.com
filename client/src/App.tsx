import { useEffect, lazy, Suspense } from "react";
import { Switch, Route, Redirect, useLocation, useParams } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import Home from "./pages/Home";
import { PortfolioTheme } from "./components/portfolio-theme";

// secondary routes are split out of the initial bundle
const CaseFile = lazy(() => import("./pages/CaseFile"));
const Blog = lazy(() => import("./pages/Blog"));
const Now = lazy(() => import("./pages/Now"));
const Uses = lazy(() => import("./pages/Uses"));
const NotFound = lazy(() => import("./pages/not-found"));

/** The old GitHub pages now live in the case files. */
function WorkshopRepoRedirect() {
  const { name } = useParams<{ name: string }>();
  return <Redirect to={`/work/${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`} replace />;
}

/** New pages start at the top; links like /#files scroll to their section once it has rendered. */
function useScrollOnNavigate() {
  const [location] = useLocation();
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) {
      window.scrollTo(0, 0);
      return;
    }
    let tries = 0;
    const seek = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView();
      else if (tries++ < 60) requestAnimationFrame(seek);
    };
    seek();
  }, [location]);
}

function Router() {
  useScrollOnNavigate();
  return (
    <Suspense fallback={<div className="notebook min-h-svh" aria-hidden />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/work/:slug" component={CaseFile} />
        <Route path="/blog" component={Blog} />
        <Route path="/now" component={Now} />
        <Route path="/uses" component={Uses} />
        <Route path="/workshop">
          <Redirect to="/#files" replace />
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
      <PortfolioTheme>
        <Router />
      </PortfolioTheme>
    </QueryClientProvider>
  );
}
