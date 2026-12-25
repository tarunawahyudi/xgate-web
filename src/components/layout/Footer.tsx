import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";
import { site } from "@/config/site";
import { common } from "@/content/common";
import { footerNav, legalLinks } from "@/content/nav";
import { sectionHref, whatsappDisplay, whatsappUrl } from "@/lib/links";

const linkCls =
  "inline-flex min-h-11 items-center text-[0.9375rem] font-medium text-ink-soft transition-colors hover:text-brand-700 active:text-brand-800 md:min-h-10";

const iconCls = "size-[1.125rem] shrink-0 text-brand-700";

/** Tautan legal ada di baris bawah agar kolom navigasi hanya berisi isi halaman. */
export function Footer() {
  const year = new Date().getFullYear();
  const t = common.footer;
  const number = whatsappDisplay();
  return (
    <footer className="border-t border-line bg-paper pb-28 md:pb-10">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-10 pt-14 md:grid-cols-2 md:gap-x-12 lg:grid-cols-[1.15fr_1.1fr_1.15fr] lg:gap-x-14 lg:pt-16">
          <div className="md:col-span-2 lg:col-span-1">
            <Logo className="h-9 w-auto" title={site.productName} />
            <p className="mt-5 max-w-[38ch] text-[0.9375rem] leading-relaxed text-ink-soft">{t.tagline}</p>
            <a
              href={site.parentUrl}
              target="_blank"
              rel="noopener"
              className="mt-2 inline-flex min-h-11 items-center text-[0.9375rem] font-semibold text-brand-700 underline decoration-brand-700/30 underline-offset-4 hover:decoration-brand-700 active:text-brand-800"
            >
              {t.product}
            </a>
          </div>

          <nav aria-label="Tautan footer" className="grid grid-cols-2 gap-x-6">
            {footerNav.map((group) => (
              <div key={group.id}>
                <p id={`footer-${group.id}`} className="font-bold text-ink">
                  {group.title}
                </p>
                <ul aria-labelledby={`footer-${group.id}`} className="mt-2">
                  {group.links.map((l) => (
                    <li key={l.id}>
                      <Link href={sectionHref(l.id)} className={linkCls}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div>
            <p className="font-bold text-ink">{t.contactTitle}</p>
            <ul className="mt-2">
              <li>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener"
                  className={`${linkCls} gap-2.5`}
                  data-cta="footer-whatsapp"
                >
                  <WhatsAppIcon className={iconCls} />
                  {number && <span className="sr-only">{t.whatsappLabel}</span>}
                  {number ?? t.whatsappLabel}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className={`${linkCls} gap-2.5`} data-cta="footer-email">
                  <svg viewBox="0 0 24 24" className={iconCls} fill="none" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.8" />
                    <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                  </svg>
                  <span className="sr-only">{t.emailLabel}</span>
                  {site.email}
                </a>
              </li>
              <li className="flex min-h-11 items-center gap-2.5 text-[0.9375rem] font-medium text-ink-soft md:min-h-10">
                <svg viewBox="0 0 24 24" className={iconCls} fill="none" aria-hidden="true">
                  <path
                    d="M12 21s7-6.1 7-11.2A7 7 0 0 0 5 9.8C5 14.9 12 21 12 21Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <circle cx="12" cy="9.8" r="2.4" stroke="currentColor" strokeWidth="1.8" />
                </svg>
                <span className="sr-only">{t.addressLabel}</span>
                <address className="not-italic">{site.address}</address>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-6 text-[0.8125rem] leading-relaxed text-ink-soft">
          <div className="flex flex-col gap-x-10 gap-y-1 md:flex-row md:items-center">
            <p>{t.copyright(year)}</p>
            <ul className="flex flex-wrap gap-x-6">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-flex min-h-11 items-center font-semibold transition-colors hover:text-brand-700 active:text-brand-800"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
