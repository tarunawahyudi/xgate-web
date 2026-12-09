"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { CtaButton } from "@/components/ui/CtaButton";
import { common } from "@/content/common";
import { navLinks } from "@/content/nav";
import { sectionHref, whatsappUrl } from "@/lib/links";

/*
 * Header transparan di atas hero, lalu putih buram saat halaman digulir
 * (satu-satunya blur di luar kartu alur hero, R-10).
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top)] transition-[background-color,border-color,box-shadow] duration-200 ${
        scrolled
          ? "border-b border-line bg-white/85 shadow-[0_8px_24px_-18px_rgb(17_26_74/0.35)] backdrop-blur-md backdrop-saturate-150"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" aria-label={common.homeLabel} className="-m-1 shrink-0 rounded-[10px] p-1">
          <Logo className="h-8 w-auto" />
        </Link>

        <nav aria-label="Navigasi utama" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((l) => (
              <li key={l.id}>
                <Link
                  href={sectionHref(l.id)}
                  className="inline-flex min-h-11 items-center rounded-full px-4 text-[0.9375rem] font-semibold text-ink transition-colors hover:bg-brand-50 hover:text-brand-700 active:bg-brand-100"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <CtaButton href={sectionHref("kontak")} cta="header-konsultasi">
            {common.cta.consult}
          </CtaButton>
        </div>

        <button
          type="button"
          className="-mr-2 grid size-11 place-items-center rounded-full text-ink transition hover:bg-brand-50 active:scale-95 lg:hidden"
          aria-label={common.menu.open}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="menu-sheet"
          onClick={() => setOpen(true)}
        >
          <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true" fill="none">
            <path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <BottomSheet
        id="menu-sheet"
        open={open}
        onClose={() => setOpen(false)}
        title={common.menu.title}
        closeLabel={common.menu.close}
      >
        <nav aria-label="Navigasi utama (seluler)">
          <ul className="px-3">
            {navLinks.map((l, i) => (
              <li key={l.id} className={i ? "border-t border-line" : ""}>
                <Link
                  href={sectionHref(l.id)}
                  onClick={() => setOpen(false)}
                  className="flex min-h-14 items-center gap-3 rounded-[14px] px-3 text-xl font-bold text-ink transition active:scale-[0.99] active:bg-brand-50"
                >
                  <span aria-hidden="true" className="skew-blade h-4 w-1.5 rounded-[1px] bg-brand-600" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-3 grid gap-2.5 border-t border-line px-5 pt-5">
          <CtaButton href={sectionHref("kontak")} cta="menu-konsultasi" size="lg" className="w-full">
            {common.cta.consult}
          </CtaButton>
          <CtaButton href={whatsappUrl()} cta="menu-whatsapp" variant="secondary" size="lg" whatsapp className="w-full">
            {common.cta.whatsapp}
          </CtaButton>
          <p className="pt-1 text-center text-sm text-ink-soft">{common.menu.sheetNote}</p>
        </div>
      </BottomSheet>
    </header>
  );
}
