import { Icon3D } from "@/components/brand/Icon3D";
import { Logo } from "@/components/brand/Logo";
import { CtaButton } from "@/components/ui/CtaButton";
import { Photo } from "@/components/ui/Photo";
import { hero } from "@/content/landing";
import { sectionHref } from "@/lib/links";

function FlowArrow() {
  return (
    <svg viewBox="0 0 24 12" className="h-3 w-6 shrink-0 text-brand-600" fill="none" aria-hidden="true">
      <path
        d="M1 6h20m-5-4.5L21 6l-5 4.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Kartu alur di atas foto: satu-satunya elemen kaca di halaman (R-10). Menjelaskan apa yang dikerjakan. */
function FlowCard({ className = "" }: { className?: string }) {
  const f = hero.flow;
  return (
    <div
      className={`rounded-[18px] border border-white/70 bg-white/80 p-4 shadow-panel backdrop-blur-md sm:p-5 ${className}`}
    >
      <p className="text-[0.8125rem] font-semibold text-ink-soft">{f.label}</p>
      <div className="mt-2.5 flex items-center gap-2.5 text-[0.875rem] font-bold text-ink sm:gap-3">
        <span>{f.from}</span>
        <FlowArrow />
        <span className="flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 shadow-[0_4px_12px_-6px_rgb(17_26_74/0.35)]">
          <Logo variant="symbol" className="h-3.5 w-auto" />
          {f.via}
        </span>
        <FlowArrow />
        <span>{f.to}</span>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="beranda" aria-labelledby="hero-title" className="relative bg-white pt-[72px]">
      <div className="relative lg:min-h-[660px] lg:pb-[120px]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-[560px] pt-12 sm:pt-16 lg:pt-24">
            <h1 id="hero-title" className="text-display">
              {hero.titleLead}
              <span className="text-brand-700">{hero.titleAccent}</span>
              {hero.titleTail}
            </h1>
            <p className="measure mt-6 text-[1.0625rem] leading-relaxed text-ink-soft md:text-lg">{hero.subtitle}</p>
            <div id="hero-cta" className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <CtaButton href={sectionHref("kontak")} cta="hero-konsultasi" size="lg">
                {hero.ctaPrimary}
              </CtaButton>
              <a
                href={sectionHref("layanan")}
                data-cta="hero-layanan"
                className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-2 font-bold text-ink transition-colors hover:text-brand-700"
              >
                {hero.ctaSecondary}
                {/* Panah bawah: tautan ini menggulir ke section di bawah, bukan pindah halaman (R-08). */}
                <svg
                  viewBox="0 0 16 16"
                  className="size-4 transition-transform group-hover:translate-y-0.5"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M8 2v11m-4.5-4.5L8 13l4.5-4.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Satu foto untuk semua ukuran: di bawah teks pada layar kecil, di kanan pada desktop.
            Tepi kiri miring sejajar bilah logo X. */}
        <div className="relative mt-10 lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:w-[52vw] lg:max-w-[920px]">
          <Photo
            name="medical-centre"
            alt={hero.photoAlt}
            sizes="(min-width: 1024px) 52vw, 94vw"
            priority
            className="clip-blade-left ml-auto aspect-[4/3] w-[94%] sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:w-full"
            imgClassName="object-[30%_50%]"
          />
          <FlowCard className="relative z-10 mx-5 -mt-12 sm:mx-8 sm:-mt-16 sm:max-w-[440px] lg:absolute lg:right-8 lg:bottom-[150px] lg:mx-0 lg:mt-0 xl:right-12" />
        </div>
      </div>

      {/* Panel komitmen: menumpuk di atas tepi bawah foto (elevasi = panel ini paling depan). */}
      <div className="relative z-10 mx-auto mt-8 max-w-[1240px] px-5 sm:px-8 lg:-mt-[96px]">
        <ul className="grid rounded-[24px] border border-line bg-white shadow-panel sm:grid-cols-2 lg:grid-cols-4">
          {hero.commitments.map((c, i) => (
            <li
              key={c.title}
              className={`flex gap-4 p-5 sm:p-6 ${i ? "border-t border-line sm:border-t-0" : ""} ${
                i % 2 ? "sm:border-l" : ""
              } ${i > 1 ? "sm:border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""} border-line`}
            >
              <Icon3D name={c.icon} size={52} />
              <div>
                <p className="text-[1rem] leading-snug font-bold">{c.title}</p>
                <p className="mt-1 text-[0.875rem] leading-relaxed text-ink-soft">{c.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
