import Link from "next/link";
import { Mail } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { PulseLine } from "@/components/brand/PulseLine";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";
import { site } from "@/config/site";
import { common } from "@/content/common";
import { legalLinks, navLinks } from "@/content/nav";
import { sectionHref, whatsappUrl } from "@/lib/links";

const linkCls =
  "inline-flex min-h-11 min-w-11 items-center text-[0.9375rem] font-medium text-ink transition-colors hover:text-green-700 md:min-h-9";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-paper pb-28 md:pb-10">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <PulseLine className="pt-4" />

        <div className="grid gap-10 pt-12 md:grid-cols-[1.4fr_1fr_1fr] md:gap-12">
          <div>
            <Logo />
            <p className="mt-4 max-w-[30ch] text-lg font-semibold text-green-900">{site.tagline}.</p>
            <a
              href={site.parentUrl}
              target="_blank"
              rel="noopener"
              className="mt-2 inline-flex min-h-11 items-center text-[0.9375rem] font-medium text-green-700 underline decoration-green-700/30 underline-offset-4 hover:decoration-green-700"
            >
              {common.footer.product}
            </a>
          </div>

          <nav aria-label="Tautan footer">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
              {common.footer.navTitle}
            </p>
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
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
              {common.footer.contactTitle}
            </p>
            <ul className="mt-3">
              <li>
                <a href={`mailto:${site.email}`} className={`${linkCls} gap-2.5`} data-cta="footer-email">
                  <Mail className="size-[1.125rem] text-green-700" aria-hidden="true" strokeWidth={1.75} />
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
                  <WhatsAppIcon className="size-[1.125rem] text-green-700" />
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 rounded-[16px] border border-dashed border-green-700/25 bg-white/60 p-4 sm:p-5">
          <p className="font-mono text-[0.6875rem] font-medium tracking-[0.08em] text-ink-muted">
            {common.footer.noteLabel}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{common.footer.disclaimer}</p>
        </div>

        <p className="mt-6 font-mono text-xs text-ink-muted">{common.footer.copyright(year)}</p>
      </div>
    </footer>
  );
}
