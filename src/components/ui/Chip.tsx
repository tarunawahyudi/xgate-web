export type ChipStatus = "ok" | "held" | "fail" | "neutral";

/* Teks memakai turunan gelap dari warna status agar lulus AA; titik memakai warna status asli. */
const styles: Record<ChipStatus, { box: string; dot: string }> = {
  ok: { box: "bg-[#DCFCE7] text-[#14532D]", dot: "bg-status-ok" },
  held: { box: "bg-[#FEF3C7] text-[#78350F]", dot: "bg-status-held" },
  fail: { box: "bg-[#FEE2E2] text-[#7F1D1D]", dot: "bg-status-fail" },
  neutral: { box: "bg-mint-100 text-green-900", dot: "bg-green-600" },
};

/** Chip status bergaya kode triase: Terkirim / Tertahan / Gagal. */
export function Chip({
  status = "neutral",
  children,
  className = "",
}: {
  status?: ChipStatus;
  children: React.ReactNode;
  className?: string;
}) {
  const s = styles[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[0.75rem] font-medium leading-none ${s.box} ${className}`}
    >
      <span aria-hidden="true" className={`size-1.5 rounded-full ${s.dot}`} />
      {children}
    </span>
  );
}
