import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ScrollManager from "@/components/site/ScrollManager";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";

const BreakingMoney = lazy(() => import("./pages/BreakingMoney.tsx"));
const ThankYou = lazy(() => import("./pages/ThankYou.tsx"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy.tsx"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollManager />
        <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center text-neutral-400 text-sm">Loading...</div>}>
          <Routes>
            <Route path="/" element={<Index />} />
            {/* Old service pages (podcasts, clipping, motion graphics, agencies, AI video) are offline since
                Dec 2026 and send visitors to the homepage. Their page files are kept in src/pages. */}
            <Route path="/podcasts" element={<Navigate to="/" replace />} />
            <Route path="/agencies" element={<Navigate to="/" replace />} />
            <Route path="/clipping" element={<Navigate to="/" replace />} />
            <Route path="/motion-graphics" element={<Navigate to="/" replace />} />
            <Route path="/services/ai-video-strategy" element={<Navigate to="/" replace />} />
            <Route path="/services" element={<Navigate to="/" replace />} />
            <Route path="/ai-video-strategy" element={<Navigate to="/" replace />} />
            <Route path="/case-studies/breaking-money" element={<BreakingMoney />} />
            <Route path="/thank-you-page" element={<ThankYou />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
