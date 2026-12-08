import { ECG_COMPLEX } from "./ecg";
import { Knot } from "./Knot";

type Props = {
  tone?: "light" | "dark";
  /** Simpul di kedua ujung: SIMRS di kiri, SATUSEHAT di kanan. */
  knots?: boolean;
  /** Posisi kompleks EKG: tengah atau sepertiga kiri. */
  align?: "center" | "start";
  className?: string;
};

/**
 * Garis denyut pemisah section. Garis datar kiri dan kanan memanjang lewat CSS,
 * kompleks EKG di tengah berukuran tetap agar bentuknya tidak gepeng di layar sempit.
 * Saat masuk layar: garis digambar sekali, lalu diam (lihat [data-beat] di globals.css).
 */
export function PulseLine({ tone = "light", knots = true, align = "center", className = "" }: Props) {
  const dark = tone === "dark";
  const stroke = dark ? "var(--mint-300)" : "var(--green-500)";
  const seg = dark ? "bg-mint-300" : "bg-green-500";
  return (
    <div aria-hidden="true" data-beat="" className={`flex w-full items-center ${className}`}>
      {knots && <Knot size="sm" tone={dark ? "mint" : "green"} />}
      <span className={`beat-seg h-[2px] origin-left ${seg} ${align === "start" ? "w-[18%]" : "flex-1"}`} />
      <svg viewBox="0 0 140 48" className="h-10 w-[118px] shrink-0 -mx-px overflow-visible" fill="none">
        <path
          d={`M0 24 H20 ${ECG_COMPLEX} H140`}
          pathLength={1}
          className="beat-path"
          stroke={stroke}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={`M0 24 H20 ${ECG_COMPLEX} H140`}
          pathLength={1}
          className="beat-spark"
          stroke={dark ? "#FFFFFF" : "var(--green-700)"}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="0.12 1"
          strokeDashoffset="1.12"
          opacity="0"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span className={`beat-seg beat-seg-end h-[2px] flex-1 origin-left ${seg}`} />
      {knots && <Knot size="sm" tone={dark ? "mint" : "green"} />}
    </div>
  );
}
