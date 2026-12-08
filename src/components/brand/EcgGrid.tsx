type Props = {
  tone?: "light" | "dark";
  fade?: boolean;
  className?: string;
};

/** Lapisan tekstur kertas EKG. Letakkan di dalam elemen `relative`. */
export function EcgGrid({ tone = "light", fade = true, className = "" }: Props) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${tone === "dark" ? "ecg-paper-dark" : "ecg-paper"} ${
        fade ? "ecg-fade" : ""
      } ${className}`}
    />
  );
}

/** Pendaran hijau di sudut section (maks. 2 per section, opacity ≤ 0.35). */
export function Glow({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute size-[28rem] rounded-full ${className}`}
      style={{ background: "var(--glow)" }}
    />
  );
}
