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
 * Tombol utama: brand-700 solid (putih di atasnya 6.6:1). Biru logo #2F6BF5 hanya 4.6:1,
 * jadi dipakai untuk hover/aksen, bukan latar teks kecil.
 * Bentuk pil hanya untuk tombol, agar tombol terbaca beda dari kartu (radius 20px) dan input (12px).
 */
const variants: Record<Variant, string> = {
  primary: "bg-brand-700 text-white shadow-btn hover:bg-brand-800",
  secondary: "border border-line-strong bg-white text-ink hover:border-brand-600 hover:text-brand-700",
  light: "bg-white text-navy-900 shadow-[0_12px_30px_-14px_rgb(0_0_0/0.55)] hover:bg-brand-50",
  "ghost-dark": "border border-white/40 text-white hover:border-white hover:bg-white/10",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-[0.9375rem]",
  lg: "min-h-13 px-7 text-base",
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
  const cls = `inline-flex items-center justify-center gap-2 rounded-full font-bold leading-tight transition-[background-color,border-color,transform] duration-150 active:scale-[0.98] ${variants[variant]} ${sizes[size]} ${className}`;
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
