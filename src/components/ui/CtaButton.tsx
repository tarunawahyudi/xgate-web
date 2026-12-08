import Link from "next/link";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";

type Variant = "primary" | "secondary" | "light" | "ghost-dark";
type Size = "md" | "lg";

type Props = {
  href: string;
  /** Nama event untuk analitik, mis. "hero-demo", "hero-whatsapp". */
  cta: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  /** Tampilkan ikon WhatsApp di kiri label. */
  whatsapp?: boolean;
  external?: boolean;
  className?: string;
  "aria-label"?: string;
};

/*
 * Tombol utama memakai hijau 700 solid, bukan --grad-primary:
 * teks putih di atas #10B981 hanya 2.5:1 (gagal WCAG AA). Hijau 700 = 5.5:1.
 * Gradasi primer tetap dipakai di logo, yang tidak memuat teks.
 */
const variants: Record<Variant, string> = {
  primary:
    "bg-green-700 text-white shadow-[0_10px_24px_-12px_rgb(4_120_87/0.7),inset_0_1px_0_rgb(255_255_255/0.18)] hover:bg-green-800",
  secondary: "border border-green-700/30 bg-white text-green-800 hover:border-green-700 hover:bg-mint-50",
  light: "bg-white text-green-900 shadow-[0_10px_30px_-14px_rgb(0_0_0/0.5)] hover:bg-mint-50",
  "ghost-dark": "border border-white/35 text-white hover:border-white hover:bg-white/10",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-[0.9375rem]",
  lg: "min-h-13 px-6 text-base",
};

export function CtaButton({
  href,
  cta,
  children,
  variant = "primary",
  size = "md",
  whatsapp = false,
  external,
  className = "",
  ...rest
}: Props) {
  const isExternal = external ?? /^(https?:|mailto:|tel:)/.test(href);
  const cls = `inline-flex items-center justify-center gap-2 rounded-[12px] font-bold leading-tight transition-[background-color,border-color,transform] duration-150 active:scale-[0.98] ${variants[variant]} ${sizes[size]} ${className}`;
  const content = (
    <>
      {whatsapp && <WhatsAppIcon className="size-5 shrink-0" />}
      <span>{children}</span>
    </>
  );
  if (isExternal) {
    return (
      <a
        href={href}
        className={cls}
        data-cta={cta}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener" : undefined}
        aria-label={rest["aria-label"]}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} data-cta={cta} aria-label={rest["aria-label"]}>
      {content}
    </Link>
  );
}
