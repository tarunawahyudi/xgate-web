import { EcgGrid, Glow } from "@/components/brand/EcgGrid";
import { Wristband } from "@/components/brand/Wristband";
import { CheckKnot } from "@/components/ui/CheckKnot";
import { Container } from "@/components/ui/Container";
import { CtaButton } from "@/components/ui/CtaButton";
import { Accent } from "@/components/ui/SectionHeading";
import { hero } from "@/content/landing";
import { sectionHref, whatsappUrl } from "@/lib/links";
import { ComplianceMonitor } from "./ComplianceMonitor";

/*
 * Hero asimetris (teks kiri, monitor kanan), bukan hero terpusat + dashboard miring.
 * Judul adalah elemen LCP (teks), jadi tidak ada gambar besar di atas lipatan.
 */
export function Hero() {
  return (
    <section
      id="beranda"
      aria-labelledby="beranda-title"
      className="relative overflow-hidden bg-paper pt-28 pb-20 md:pt-36 md:pb-28"
    >
      <EcgGrid />
      <Glow className="-top-48 -left-40" />
      <Glow className="-right-48 bottom-[-12rem]" />
      <Container className="relative grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
        <div className="min-w-0">
          <Wristband>{hero.eyebrow}</Wristband>
          <h1 id="beranda-title" className="text-h1 mt-6">
            {hero.titleLead} <Accent>{hero.titleAccent}</Accent>
          </h1>
          <p className="measure mt-6 text-[1.0625rem] text-ink-muted md:text-lg">{hero.subtitle}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CtaButton href={sectionHref("kontak")} cta="hero-demo" size="lg">
              {hero.ctaPrimary}
            </CtaButton>
            <CtaButton href={whatsappUrl()} cta="hero-whatsapp" variant="secondary" size="lg" whatsapp>
              {hero.ctaSecondary}
            </CtaButton>
          </div>
          <ul className="mt-9 grid gap-3 sm:grid-cols-3 sm:gap-4">
            {hero.guarantees.map((g) => (
              <li
                key={g}
                className="flex items-center gap-2.5 text-[0.9375rem] leading-snug font-semibold text-green-900"
              >
                <CheckKnot />
                {g}
              </li>
            ))}
          </ul>
        </div>
        <ComplianceMonitor />
      </Container>
    </section>
  );
}
