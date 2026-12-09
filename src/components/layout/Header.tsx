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
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Penanda section aktif (garis bawah di nav desktop, seperti mockup): section yang
  // melewati garis 35% tinggi layar dianggap sedang dibaca. Di halaman lain tidak ada yang aktif.
  useEffect(() => {
    const targets = navLinks.map((l) => document.getElementById(l.id)).filter((el): el is HTMLElement => el !== null);
    if (!targets.length) return;
    const pick = () => {
      const line = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const el of targets) {
        if (el.getBoundingClientRect().top <= line) current = el.id;
      }
      setActive(current);
    };
    pick();
    window.addEventListener("scroll", pick, { passive: true });
    window.addEventListener("resize", pick);
    return () => {
      window.removeEventListener("scroll", pick);
      window.removeEventListener("resize", pick);
    };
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
          <ul className="flex h-[72px] items-stretch gap-2">
            {navLinks.map((l) => {
              const isActive = active === l.id;
              return (
                <li key={l.id} className="flex">
                  <Link
                    href={sectionHref(l.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative inline-flex items-center px-3.5 text-[0.9375rem] font-semibold transition-colors hover:text-brand-700 active:text-brand-800 ${
                      isActive ? "text-brand-700" : "text-ink"
                    }`}
                  >
                    {l.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3.5 bottom-0 h-[3px] rounded-t-full bg-brand-700 transition-transform duration-200 ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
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
