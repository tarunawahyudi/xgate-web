"use client";

import { useRef } from "react";

type Option = { id: string; label: string };

type Props = {
  options: readonly Option[];
  value: string;
  onChange: (id: string) => void;
  label: string;
  /** Prefix id panel: tab "x" mengontrol panel `${idPrefix}-panel-x`. */
  idPrefix: string;
  className?: string;
};

/**
 * Segmented control ala iOS, berperilaku sebagai tablist (WAI-ARIA):
 * panah kiri/kanan, Home/End, roving tabindex.
 */
export function SegmentedControl({ options, value, onChange, label, idPrefix, className = "" }: Props) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const index = Math.max(
    0,
    options.findIndex((o) => o.id === value),
  );

  function onKeyDown(e: React.KeyboardEvent) {
    const last = options.length - 1;
    let next = -1;
    if (e.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (e.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    if (next < 0) return;
    e.preventDefault();
    onChange(options[next].id);
    refs.current[next]?.focus();
  }

  return (
    <div
      role="tablist"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={`relative grid rounded-[14px] bg-green-900/[0.07] p-1 ${className}`}
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-1 left-1 rounded-[10px] bg-white shadow-[0_2px_8px_-2px_rgb(6_78_59/0.25)] transition-transform duration-250 ease-out"
        style={{
          width: `calc((100% - 0.5rem) / ${options.length})`,
          transform: `translateX(${index * 100}%)`,
        }}
      />
      {options.map((o, i) => {
        const selected = o.id === value;
        return (
          <button
            key={o.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${idPrefix}-tab-${o.id}`}
            aria-selected={selected}
            aria-controls={`${idPrefix}-panel-${o.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(o.id)}
            className={`relative z-10 min-h-11 rounded-[10px] px-3 text-[0.9375rem] font-bold transition-colors ${
              selected ? "text-green-900" : "text-ink-muted hover:text-green-800"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
