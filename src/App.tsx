import { lazy, Suspense, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { StaticRouter } from "react-router-dom/server";
import Header from "./components/Header";
import Footer from "./components/Footer";
const Contact = lazy(() => import("./components/Contact"));
import { Consultation } from "./components/Shared";
import { useAnalytics } from "./hooks/use-analytics";
const ServicesPage = lazy(() => import("./pages/Offerings").then(module => ({ default: module.ServicesPage })));
const WorkPage = lazy(() => import("./pages/Offerings").then(module => ({ default: module.WorkPage })));
const AboutPage = lazy(() => import("./pages/Offerings").then(module => ({ default: module.AboutPage })));
const AutomationPage = lazy(() => import("./pages/Offerings").then(module => ({ default: module.AutomationPage })));
const CaseStudy = lazy(() => import("./pages/CaseStudy"));
import { studies } from "./data/work";
import Index from "./pages/Index";
const NotFound = lazy(() => import("./pages/NotFound"));
const InsightsPage = lazy(() => import("./pages/Insights"));
const InsightsIndexPage = lazy(() => import("./pages/Insights").then(module => ({ default: module.InsightsIndex })));
const WorkflowAutomationArticle = lazy(() => import("./pages/WorkflowAutomationArticle"));

const queryClient = new QueryClient();

function Site() {
  useAnalytics();
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }, [hash]);
  return (
    <div id="home" tabIndex={-1}>
      <a href="#main" className="skip">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/ai-automation" element={<AutomationPage />} />
          <Route path="/insights" element={<InsightsIndexPage />} />
          <Route path="/insights/ai-automation-for-businesses" element={<InsightsPage />} />
          <Route path="/insights/ai-workflow-automation" element={<WorkflowAutomationArticle />} />
          <Route path="/work" element={<WorkPage />} />
          {studies.map(item => <Route key={item.id} path={"/work/" + item.id} element={<CaseStudy item={item} />} />)}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
        {!/^\/contact\/?$/.test(pathname) && <Consultation />}
      </main>
      <Footer />
    </div>
  );
}

export default function App({ staticLocation }: { staticLocation?: string } = {}) {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster /><Sonner />
        {staticLocation
          ? <StaticRouter location={staticLocation}><Site /></StaticRouter>
          : <BrowserRouter><Site /></BrowserRouter>}
      </TooltipProvider>
    </QueryClientProvider>
  );
}
