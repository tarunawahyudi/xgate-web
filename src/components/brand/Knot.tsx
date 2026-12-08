type Props = {
  size?: "sm" | "md" | "lg";
  tone?: "green" | "mint" | "amber" | "white";
  /** Cincin berdenyut (3 kali lalu berhenti). */
  pulse?: boolean;
  className?: string;
};

const sizes = {
  sm: { box: "size-3", dot: "size-1.5", ring: "size-3" },
  md: { box: "size-4", dot: "size-2", ring: "size-4" },
  lg: { box: "size-6", dot: "size-3", ring: "size-6" },
};

const tones = {
  green: { dot: "bg-green-600", ring: "border-green-500" },
  mint: { dot: "bg-mint-300", ring: "border-mint-300" },
  amber: { dot: "bg-status-held", ring: "border-status-held" },
  white: { dot: "bg-white", ring: "border-white" },
};

/** Simpul: titik penghubung bercincin. Dipakai sebagai bullet, penanda koneksi, dan "LIVE". */
export function Knot({ size = "md", tone = "green", pulse = false, className = "" }: Props) {
  const s = sizes[size];
  const t = tones[tone];
  return (
    <span aria-hidden="true" className={`relative inline-grid shrink-0 place-items-center ${s.box} ${className}`}>
      {pulse && <span className={`knot-ring absolute inset-0 rounded-full border-2 ${t.ring}`} />}
      <span className={`absolute inset-0 rounded-full border-[1.5px] opacity-40 ${t.ring}`} />
      <span className={`rounded-full ${s.dot} ${t.dot}`} />
    </span>
  );
}
