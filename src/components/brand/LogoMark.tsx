import { useId } from "react";

type Props = {
  /** "color": kotak bergradasi + garis putih. "white": untuk latar gelap. */
  tone?: "color" | "white";
  className?: string;
  title?: string;
};

/**
 * Simbol: dua simpul dihubungkan satu puncak denyut EKG, di dalam kotak membulat.
 * Ceritanya: data berangkat dari SIMRS (simpul kiri), "berdetak", lalu tiba (simpul kanan).
 */
export function LogoMark({ tone = "color", className, title }: Props) {
  const gid = useId();
  const isWhite = tone === "white";
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {!isWhite && (
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#10B981" />
            <stop offset="0.55" stopColor="#059669" />
            <stop offset="1" stopColor="#047857" />
          </linearGradient>
        </defs>
      )}
      <rect width="40" height="40" rx="11" fill={isWhite ? "#FFFFFF" : `url(#${gid})`} />
      <path
        d="M8.5 22.5H14.5L17 26L20.5 10.5L24 29.5L26.5 22.5H31.5"
        fill="none"
        stroke={isWhite ? "#064E3B" : "#FFFFFF"}
        strokeWidth="2.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="8.5" cy="22.5" r="2.6" fill={isWhite ? "#064E3B" : "#FFFFFF"} />
      <circle cx="31.5" cy="22.5" r="2.6" fill={isWhite ? "#064E3B" : "#FFFFFF"} />
    </svg>
  );
}
