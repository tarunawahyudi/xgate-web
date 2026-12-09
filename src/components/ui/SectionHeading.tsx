type Props = {
  id: string;
  kicker?: string;
  title: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  /** "split": judul di kiri, pengantar (children) di kanan sejajar baris bawah judul. Untuk section lebar. */
  layout?: "stack" | "split";
  className?: string;
  children?: React.ReactNode;
};

/**
 * Penanda section: dua bilah miring (biru + indigo) seperti bilah logo XGATE,
 * diikuti label biasa (bukan huruf kapital berjarak lebar).
 */
export function Kicker({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <p className={`flex items-center gap-3 text-[0.9375rem] font-bold ${dark ? "text-brand-100" : "text-brand-700"}`}>
      <span aria-hidden="true" className="flex gap-[3px]">
        <span className={`skew-blade h-3.5 w-1.5 rounded-[1px] ${dark ? "bg-brand-300" : "bg-brand-600"}`} />
        <span className={`skew-blade h-3.5 w-1.5 rounded-[1px] ${dark ? "bg-violet-300" : "bg-violet-600"}`} />
      </span>
      {children}
    </p>
  );
}

export function SectionHeading({
  id,
  kicker,
  title,
  tone = "light",
  align = "left",
  layout = "stack",
  className = "",
  children,
}: Props) {
  const dark = tone === "dark";
  if (layout === "split") {
    return (
      <div className={`grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16 ${className}`}>
        <div className="max-w-[40rem]">
          {kicker && <Kicker tone={tone}>{kicker}</Kicker>}
          <h2 id={id} className={`text-h2 ${kicker ? "mt-4" : ""} ${dark ? "text-white" : ""}`}>
            {title}
          </h2>
        </div>
        {children && <div className="lg:pb-1.5">{children}</div>}
      </div>
    );
  }
  return (
    <div
      className={`${align === "center" ? "mx-auto flex flex-col items-center text-center" : ""} max-w-[46rem] ${className}`}
    >
      {kicker && <Kicker tone={tone}>{kicker}</Kicker>}
      <h2 id={id} className={`text-h2 ${kicker ? "mt-4" : ""} ${dark ? "text-white" : ""}`}>
        {title}
      </h2>
      {children}
    </div>
  );
}
