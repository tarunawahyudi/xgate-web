import type { Metadata } from "next";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { CtaButton } from "@/components/ui/CtaButton";
import { Kicker } from "@/components/ui/SectionHeading";
import { notFound } from "@/content/legal";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan",
  robots: { index: false, follow: false },
};

/** 404: simbol X dengan dua bilah kanan terlepas, tanda "sambungan terputus". */
export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="bg-white pt-36 pb-24 md:pt-44">
      <Container className="grid max-w-[960px]! items-center gap-12 md:grid-cols-[1fr_200px]">
        <div>
          <Kicker>{notFound.code}</Kicker>
          <h1 id="nf-title" className="text-display mt-4">
            {notFound.title}
          </h1>
          <p className="mt-4 text-lg text-ink-soft">{notFound.text}</p>
          <CtaButton href="/" cta="404-home" size="lg" className="mt-8">
            {notFound.back}
          </CtaButton>
        </div>
        <div aria-hidden="true" className="relative hidden h-40 md:block">
          <Logo variant="symbol" className="absolute inset-0 h-full w-auto opacity-15" />
          <Logo variant="symbol" className="absolute inset-0 h-full w-auto [clip-path:inset(0_50%_0_0)]" />
        </div>
      </Container>
    </section>
  );
}
