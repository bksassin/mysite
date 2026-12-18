"use client";

import { useEffect } from "react";

/**
 * Scroll-in animations. Elements marked data-reveal (single) or
 * data-reveal-group (children staggered) start hidden once the html element
 * carries the reveal-on class (set by an inline script in the root layout so
 * there is no flash) and get is-in when they enter the viewport. Without JS
 * nothing is ever hidden. Reduced-motion users see everything immediately.
 */
export default function Reveal() {
  useEffect(() => {
    document.documentElement.classList.add("reveal-on");
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal], [data-reveal-group]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      for (const el of targets) el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      // Huge top margin: anything already scrolled past (anchor jumps, reload mid-page) counts as seen.
      { rootMargin: "9999px 0px -10% 0px", threshold: 0.05 },
    );
    for (const el of targets) io.observe(el);
    return () => io.disconnect();
  }, []);
  return null;
}
