/* Ikon line-art custom untuk Cara Kerja (stroke 1.75, hijau). */
const common = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function SimrsIcon({ className = "size-14" }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 56" className={className} aria-hidden="true" focusable="false">
      <rect x="7" y="9" width="42" height="29" rx="4" {...common} />
      <path d="M21 46h14M28 38v8" {...common} />
      <path d="M13 17h12M13 22.5h18M13 28h9" {...common} />
      <circle cx="40" cy="22" r="4.5" {...common} />
      <path d="M40 19.8v2.4l1.6 1" {...common} />
    </svg>
  );
}

export function KnotIcon({ className = "size-14" }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 56" className={className} aria-hidden="true" focusable="false">
      <path d="M3 28h11l3-5 4 12 4-17 3 10h0" {...common} />
      <circle cx="35" cy="28" r="7" {...common} />
      <circle cx="35" cy="28" r="12" {...common} strokeOpacity=".4" />
      <circle cx="35" cy="28" r="2.5" fill="currentColor" />
      <path d="M47 28h6" {...common} />
    </svg>
  );
}

export function NationalServerIcon({ className = "size-14" }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 56" className={className} aria-hidden="true" focusable="false">
      <path d="M17 39h-2.5a9.5 9.5 0 0 1-1.2-18.9A13 13 0 0 1 38.6 17 10.5 10.5 0 0 1 41 38.9" {...common} />
      <circle cx="29" cy="38" r="9" {...common} />
      <path d="M25 38.2l2.8 2.8 5.4-5.6" {...common} />
    </svg>
  );
}
