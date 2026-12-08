"use client";

import { useEffect } from "react";

/**
 * Satu observer untuk semua elemen [data-beat]: "armed" saat siap,
 * "on" saat masuk layar (sekali saja). Tanpa JS, garis tampil utuh.
 */
export function BeatObserver() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-beat]:not([data-beat='on'])"));
    if (!els.length || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.beat = "on";
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.4 },
    );
    for (const el of els) {
      el.dataset.beat = "armed";
      io.observe(el);
    }
    return () => io.disconnect();
  }, []);
  return null;
}
