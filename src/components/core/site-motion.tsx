"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/** Blocks that fade up as they scroll into view. */
const TARGETS = "main section, main article, main [data-reveal]";

/**
 * Website motion, mounted once in the (view) layout:
 * - smooth wheel scrolling (Lenis), paused while a dialog locks the page;
 * - scroll reveal: sections and cards that start below the fold fade up when they enter
 *   the viewport. Content already on screen is never hidden, so nothing flashes.
 * Both are skipped when the visitor prefers reduced motion. Styles: `[data-rv]` in globals.css.
 */
export function SiteMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.11,
      anchors: true,
      allowNestedScroll: true,
    });
    // Radix dialogs, sheets and menus lock the body: stop smooth scrolling behind them.
    const syncLock = () => {
      if (document.body.hasAttribute("data-scroll-locked")) lenis.stop();
      else lenis.start();
    };
    const lockObserver = new MutationObserver(syncLock);
    lockObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ["data-scroll-locked"],
    });

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          el.dataset.rv = "in";
          el.addEventListener(
            "animationend",
            () => {
              el.dataset.rv = "done";
              el.style.removeProperty("--rv-delay");
            },
            { once: true },
          );
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const scan = () => {
      const fold = window.innerHeight * 0.95;
      const batch = new Map<Element | null, number>();
      for (const el of document.querySelectorAll<HTMLElement>(TARGETS)) {
        if (el.dataset.rv) continue;
        el.dataset.rv = "seen";
        if (el.getBoundingClientRect().top < fold) continue;
        // A block inside one that is still waiting moves with its parent.
        if (el.parentElement?.closest('[data-rv="pending"]')) continue;
        // Siblings found together (card grids) come in one after another.
        const index = batch.get(el.parentElement) ?? 0;
        batch.set(el.parentElement, index + 1);
        el.style.setProperty("--rv-delay", `${Math.min(index, 5) * 70}ms`);
        el.dataset.rv = "pending";
        io.observe(el);
      }
    };

    // Start once the page has hydrated; then follow navigation and "load more".
    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    };
    const domObserver = new MutationObserver(schedule);
    const start = window.setTimeout(() => {
      scan();
      domObserver.observe(document.body, { childList: true, subtree: true });
    }, 250);

    return () => {
      window.clearTimeout(start);
      cancelAnimationFrame(frame);
      domObserver.disconnect();
      lockObserver.disconnect();
      io.disconnect();
      lenis.destroy();
      for (const el of document.querySelectorAll<HTMLElement>("[data-rv]")) {
        delete el.dataset.rv;
        el.style.removeProperty("--rv-delay");
      }
    };
  }, []);

  return null;
}
