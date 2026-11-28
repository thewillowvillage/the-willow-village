import { Outlet } from "react-router";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";
import { WhatsAppButton } from "./WhatsAppButton";
import { ScrollToTop } from "./ScrollToTop";
import { useAutoReveal } from "../hooks/useAutoReveal";
import { Suspense, useEffect } from "react";
import { useLocation } from "react-router";

function PageFallback() {
  return (
    <div className="flex items-center justify-center py-32" aria-busy="true" aria-label="Loading page">
      <div className="text-center">
        <div className="mx-auto mb-4 h-12 w-12 rounded-full border-4 border-[#EDF2E1] border-t-[#6FA83C] animate-spin" />
        <p className="text-[#4E6327] font-semibold">Loading…</p>
      </div>
    </div>
  );
}

export function Root() {
  const { pathname } = useLocation();
  useAutoReveal(pathname);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant"
    });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </div>
  );
}