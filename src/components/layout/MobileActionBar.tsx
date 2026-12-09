"use client";

import { useEffect, useState } from "react";
import { CtaButton } from "@/components/ui/CtaButton";
import { common } from "@/content/common";
import { sectionHref, whatsappUrl } from "@/lib/links";

/**
 * Bar aksi bawah (< 768px). Muncul setelah tombol CTA hero (#hero-cta) tergulir lewat,
 * dan menyingkir saat section kontak terlihat agar tidak menutupi form.
 */
export function MobileActionBar() {
  const [pastHero, setPastHero] = useState(false);
  const [atContact, setAtContact] = useState(false);

  useEffect(() => {
    // Halaman tanpa hero: pakai elemen pertama di <main> sebagai patokan.
    const hero = document.getElementById("hero-cta") ?? document.querySelector("main > *");
    const contact = document.getElementById("kontak");
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0);
        if (e.target === contact) setAtContact(e.isIntersecting);
      }
    });
    if (hero) io.observe(hero);
    if (contact) io.observe(contact);
    return () => io.disconnect();
  }, []);

  const visible = pastHero && !atContact;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-10px_30px_-20px_rgb(17_26_74/0.4)] transition-transform duration-300 ease-out md:hidden ${
        visible ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      inert={!visible}
    >
      <div className="flex gap-2.5">
        <CtaButton href={whatsappUrl()} cta="bar-whatsapp" variant="secondary" whatsapp className="shrink-0 px-4">
          {common.cta.whatsappShort}
        </CtaButton>
        <CtaButton href={sectionHref("kontak")} cta="bar-konsultasi" className="flex-1">
          {common.cta.consult}
        </CtaButton>
      </div>
    </div>
  );
}
