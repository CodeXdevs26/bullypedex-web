import type React from "react";
import { Suspense } from "react";
import Footer from "@/components/core/footer";
import Navbar from "@/components/core/navbar";
import { SiteMotion } from "@/components/core/site-motion";

/**
 * Website shell. The navbar is `fixed` (h-16 / md:h-24), so pages offset their first section
 * with `pt-16 md:pt-24` (or more).
 */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteMotion />
      <Suspense
        fallback={
          <div className="fixed top-0 left-0 z-50 h-16 w-full bg-white md:h-24" />
        }
      >
        <Navbar />
      </Suspense>
      {children}
      <Footer />
    </>
  );
}
