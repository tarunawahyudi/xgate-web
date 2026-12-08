"use client";

import { useEffect, useState } from "react";

type Props = {
  /** id elemen scroller (ul dengan scroll-snap). */
  targetId: string;
  label: string;
  /** Label aksesibel per titik (harus serializable dari Server Component). */
  itemLabels: readonly string[];
  className?: string;
};

/**
 * Indikator titik untuk carousel CSS scroll-snap. Titik adalah tombol
 * (bisa difokus & ditekan) yang menggulir ke kartu terkait.
 */
export function CarouselDots({ targetId, label, itemLabels, className = "" }: Props) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(items.indexOf(e.target as HTMLElement));
        }
      },
      { root: el, threshold: 0.6 },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [targetId]);

  function go(i: number) {
    const el = document.getElementById(targetId);
    const item = el?.children[i] as HTMLElement | undefined;
    if (!el || !item) return;
    el.scrollTo({ left: item.offsetLeft - el.offsetLeft - 20, behavior: "smooth" });
  }

  return (
    <div role="group" aria-label={label} className={`flex justify-center gap-1 ${className}`}>
      {itemLabels.map((itemLabel, i) => (
        <button
          key={i}
          type="button"
          onClick={() => go(i)}
          aria-label={itemLabel}
          aria-current={active === i ? "true" : undefined}
          className="grid size-11 place-items-center"
        >
          <span
            className={`block h-2 rounded-full transition-all duration-300 ${
              active === i ? "w-6 bg-green-700" : "w-2 bg-green-900/20"
            }`}
          />
        </button>
      ))}
    </div>
  );
}
