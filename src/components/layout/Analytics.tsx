"use client";

import { useEffect } from "react";
import { site } from "@/config/site";
import { events, track } from "@/lib/analytics";

/**
 * 1) Melacak klik semua elemen [data-cta] (satu listener, tanpa kode per tombol).
 * 2) Memuat skrip analitik setelah interaksi pertama, agar tidak membebani skor Lighthouse.
 */
export function Analytics() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-cta]");
      if (!el) return;
      const cta = el.dataset.cta ?? "";
      const href = el.getAttribute("href") ?? "";
      if (href.includes("wa.me")) track(events.whatsapp, { cta });
      else if (cta.includes("demo") || href.endsWith("#kontak")) track(events.demo, { cta });
    }
    document.addEventListener("click", onClick);

    const { provider, domain, scriptSrc, websiteId } = site.analytics;
    let loaded = false;
    function load() {
      if (loaded || !provider) return;
      loaded = true;
      const s = document.createElement("script");
      s.defer = true;
      if (provider === "plausible" && domain) {
        s.src = scriptSrc || "https://plausible.io/js/script.js";
        s.dataset.domain = domain;
      } else if (provider === "umami" && scriptSrc && websiteId) {
        s.src = scriptSrc;
        s.dataset.websiteId = websiteId;
      } else return;
      document.head.appendChild(s);
    }
    const opts = { once: true, passive: true } as const;
    const evs = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
    evs.forEach((ev) => window.addEventListener(ev, load, opts));

    return () => {
      document.removeEventListener("click", onClick);
      evs.forEach((ev) => window.removeEventListener(ev, load));
    };
  }, []);
  return null;
}
