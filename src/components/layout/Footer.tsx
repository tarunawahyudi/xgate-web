import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";
import { site } from "@/config/site";
import { common } from "@/content/common";
import { legalLinks, navLinks } from "@/content/nav";
import { sectionHref, whatsappUrl } from "@/lib/links";

const linkCls =
  "inline-flex min-h-11 items-center text-[0.9375rem] font-medium text-ink-soft transition-colors hover:text-brand-700 md:min-h-9";

/** Footer tiga blok: identitas, navigasi, kontak. Disclaimer Kemenkes wajib (SPEC 1). */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-paper pb-28 md:pb-10">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-10 pt-14 md:grid-cols-[1.5fr_1fr_1fr] md:gap-12">
          <div>
            <Logo className="h-9 w-auto" title={site.productName} />
            <p className="mt-5 max-w-[36ch] text-[0.9375rem] leading-relaxed text-ink-soft">{common.footer.tagline}</p>
            <a
              href={site.parentUrl}
              target="_blank"
              rel="noopener"
              className="mt-2 inline-flex min-h-11 items-center text-[0.9375rem] font-semibold text-brand-700 underline decoration-brand-700/30 underline-offset-4 hover:decoration-brand-700"
            >
              {common.footer.product}
            </a>
          </div>

          <nav aria-label="Tautan footer">
            <p className="text-sm font-bold text-ink">{common.footer.navTitle}</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 md:grid-cols-1">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <Link href={sectionHref(l.id)} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-sm font-bold text-ink">{common.footer.contactTitle}</p>
            <ul className="mt-3">
              <li>
                <a href={`mailto:${site.email}`} className={`${linkCls} gap-2.5`} data-cta="footer-email">
                  <svg viewBox="0 0 24 24" className="size-[1.125rem] text-brand-700" fill="none" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.8" />
                    <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                  </svg>
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener"
                  className={`${linkCls} gap-2.5`}
                  data-cta="footer-whatsapp"
                >
                  <WhatsAppIcon className="size-[1.125rem] text-brand-700" />
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-[0.8125rem] leading-relaxed text-ink-soft md:flex-row md:justify-between md:gap-10">
          <p className="max-w-[80ch]">{common.footer.disclaimer}</p>
          <p className="shrink-0">{common.footer.copyright(year)}</p>
        </div>
      </div>
    </footer>
  );
}
