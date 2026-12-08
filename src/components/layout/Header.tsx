"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Knot } from "@/components/brand/Knot";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { CtaButton } from "@/components/ui/CtaButton";
import { common } from "@/content/common";
import { navLinks } from "@/content/nav";
import { sectionHref, whatsappUrl } from "@/lib/links";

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
      className={`fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top)] transition-[background-color,border-color,backdrop-filter] duration-200 ${
        scrolled
          ? "border-b border-line bg-white/80 backdrop-blur-md backdrop-saturate-150"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-6">
        <Link href="/" aria-label={common.homeLabel} className="-m-1 rounded-[14px] p-1">
          <Logo />
        </Link>

        <nav aria-label="Navigasi utama" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((l) => (
              <li key={l.id}>
                <Link
                  href={sectionHref(l.id)}
                  className="inline-flex min-h-11 items-center rounded-[10px] px-3.5 text-[0.9375rem] font-semibold text-ink transition-colors hover:bg-mint-50 hover:text-green-800"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden md:block">
          <CtaButton href={sectionHref("kontak")} cta="header-demo">
            {common.cta.demo}
          </CtaButton>
        </div>

        <button
          type="button"
          className="-mr-2 grid size-11 place-items-center rounded-[12px] text-green-900 transition hover:bg-mint-50 active:scale-95 md:hidden"
          aria-label={common.menu.open}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="menu-sheet"
          onClick={() => setOpen(true)}
        >
          <Menu className="size-6" aria-hidden="true" strokeWidth={2} />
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
              <li key={l.id} className={i ? "border-t border-dashed border-line" : ""}>
                <Link
                  href={sectionHref(l.id)}
                  onClick={() => setOpen(false)}
                  className="flex min-h-14 items-center gap-3 rounded-[14px] px-3 text-xl font-bold text-green-900 transition active:scale-[0.99] active:bg-mint-50"
                >
                  <Knot size="sm" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-3 grid gap-2.5 border-t border-line px-5 pt-5">
          <CtaButton href={sectionHref("kontak")} cta="menu-demo" size="lg" className="w-full">
            {common.cta.demoFree}
          </CtaButton>
          <CtaButton href={whatsappUrl()} cta="menu-whatsapp" variant="secondary" size="lg" whatsapp className="w-full">
            {common.cta.whatsapp}
          </CtaButton>
          <p className="pt-1 text-center text-sm text-ink-muted">{common.menu.sheetNote}</p>
        </div>
      </BottomSheet>
    </header>
  );
}
