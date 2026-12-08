type Props = {
  /** Teks monospace di header, mis. "NO. REG: 26-00123". */
  code?: React.ReactNode;
  /** Elemen di kanan header (chip status, label). */
  aside?: React.ReactNode;
  tone?: "white" | "paper" | "dark";
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
  as?: "div" | "article" | "li";
};

/**
 * Kartu bergaya papan klip rekam medis: header tipis monospace, garis putus-putus,
 * lalu isi. Bayangan hanya penanda elevasi kartu di atas latar kertas (R-12).
 */
export function ChartCard({
  code,
  aside,
  tone = "white",
  className = "",
  bodyClassName = "p-5 sm:p-6",
  children,
  as: Tag = "div",
}: Props) {
  const dark = tone === "dark";
  const base = {
    white: "bg-white border-line shadow-soft",
    paper: "bg-paper border-line",
    dark: "bg-green-900/60 border-white/12 text-white",
  }[tone];
  return (
    <Tag className={`relative overflow-hidden rounded-[20px] border ${base} ${className}`}>
      {(code || aside) && (
        <div
          className={`flex min-h-11 items-center justify-between gap-3 border-b border-dashed px-5 py-2.5 font-mono text-[0.75rem] sm:px-6 ${
            dark ? "border-white/15 text-mint-100" : "border-line text-ink-muted"
          }`}
        >
          <span className="truncate">{code}</span>
          {aside && <span className="shrink-0">{aside}</span>}
        </div>
      )}
      <div className={bodyClassName}>{children}</div>
    </Tag>
  );
}
