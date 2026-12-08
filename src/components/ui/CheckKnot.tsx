/** Ikon centang di dalam simpul bercincin (jaminan hero, poin keamanan). */
export function CheckKnot({ tone = "green", className = "size-6" }: { tone?: "green" | "mint"; className?: string }) {
  const c = tone === "mint" ? "#6EE7B7" : "#047857";
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="11" fill="none" stroke={c} strokeOpacity=".35" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="7.5" fill={tone === "mint" ? "rgb(110 231 183 / .14)" : "#D1FAE5"} />
      <path
        d="M8.6 12.2l2.2 2.2 4.6-4.8"
        fill="none"
        stroke={c}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
