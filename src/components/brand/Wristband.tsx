import { Knot } from "./Knot";

type Props = {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
  as?: "p" | "span" | "div";
};

/**
 * Label bergaya gelang identitas pasien: pil memanjang, "kancing" bulat di kiri,
 * teks monospace. Huruf kapital + tracking ringan meniru label cetak gelang (R-06: alasan identitas).
 */
export function Wristband({ children, tone = "light", className = "", as: Tag = "p" }: Props) {
  const dark = tone === "dark";
  return (
    <Tag
      className={`inline-flex max-w-full items-stretch overflow-hidden rounded-full border font-mono text-[0.6875rem] font-medium uppercase leading-none tracking-[0.08em] sm:text-xs ${
        dark
          ? "border-white/20 bg-white/8 text-mint-100"
          : "border-line bg-white text-green-800 shadow-[0_1px_0_rgb(6_78_59/0.06)]"
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`grid w-8 shrink-0 place-items-center border-r border-dashed ${
          dark ? "border-white/20 bg-white/6" : "border-line bg-mint-50"
        }`}
      >
        <Knot size="sm" tone={dark ? "mint" : "green"} />
      </span>
      <span className="flex min-h-8 min-w-0 items-center px-3 py-1.5">
        <span className="pt-px leading-snug sm:truncate">{children}</span>
      </span>
    </Tag>
  );
}
