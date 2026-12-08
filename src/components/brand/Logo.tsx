import { site } from "@/config/site";
import { common } from "@/content/common";
import { LogoMark } from "./LogoMark";

type Props = {
  variant?: "full" | "symbol";
  tone?: "color" | "white";
  showByline?: boolean;
  className?: string;
};

/**
 * Wordmark ditulis sebagai teks HTML (Plus Jakarta Sans 800), bukan SVG,
 * supaya nama produk ikut berubah saat site.productName diganti.
 */
export function Logo({ variant = "full", tone = "color", showByline = true, className = "" }: Props) {
  if (variant === "symbol") {
    return <LogoMark tone={tone} className={`size-9 ${className}`} title={site.productName} />;
  }
  const onDark = tone === "white";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark tone={tone} className="size-9 shrink-0" />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.375rem] font-extrabold tracking-[-0.03em] ${
            onDark ? "text-white" : "text-green-900"
          }`}
        >
          {site.productName}
        </span>
        {showByline && (
          <span
            className={`mt-1 font-mono text-[0.6875rem] tracking-[0.02em] ${
              onDark ? "text-mint-300" : "text-ink-muted"
            }`}
          >
            {common.byParent}
          </span>
        )}
      </span>
    </span>
  );
}
