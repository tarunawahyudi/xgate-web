import { Icon3D } from "@/components/brand/Icon3D";
import { CtaButton } from "@/components/ui/CtaButton";
import { Photo } from "@/components/ui/Photo";
import { hero } from "@/content/landing";
import { sectionHref } from "@/lib/links";

/**
 * Dua panel kaca miring di atas foto, sudutnya sama dengan bilah logo X.
 * Hanya warna putih tipis + garis tepi, tanpa backdrop-blur, jadi tidak menambah
 * jumlah elemen kaca (R-10). Fungsinya: menautkan foto gedung ke identitas XGATE.
 */
function Blades() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <span className="skew-blade absolute -top-10 left-[44%] h-[70%] w-[20%] rounded-b-[36px] border border-white/50 bg-gradient-to-b from-white/35 to-white/5" />
      <span className="skew-blade absolute -top-10 left-[70%] h-[42%] w-[13%] rounded-b-[28px] border border-white/45 bg-gradient-to-b from-white/30 to-white/0" />
    </div>
  );
}

export function Hero() {
  return (
    <section id="beranda" aria-labelledby="hero-title" className="relative">
      {/* Panggung hero: latar biru sangat muda, foto gedung di kanan yang memudar ke kiri. */}
      <div className="relative bg-[linear-gradient(180deg,#eef3fc_0%,#f6f8fd_70%,#ffffff_100%)] pt-[72px] lg:min-h-[620px] lg:pb-[150px]">
        <div className="relative z-10 mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-[680px] pt-10 sm:pt-16 lg:pt-24">
            {/* "Solusi Integrasi SATUSEHAT" satu kelompok (satu baris di desktop), sisanya dibagi rata. */}
            <h1 id="hero-title" className="text-display lg:text-[2.75rem] xl:text-[3.15rem]">
              <span className="block lg:whitespace-nowrap">
                {hero.titleLead}
                <span className="text-brand-700">{hero.titleAccent}</span>
              </span>
              <span className="mt-1 block text-[0.78em] text-balance">{hero.titleTail}</span>
            </h1>
            <p className="mt-6 max-w-[46ch] text-[1.0625rem] leading-relaxed text-ink-soft md:text-lg">
              {hero.subtitle}
            </p>
            <div id="hero-cta" className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-7">
              <CtaButton href={sectionHref("kontak")} cta="hero-konsultasi" size="lg">
                {hero.ctaPrimary}
              </CtaButton>
              <a
                href={sectionHref("layanan")}
                data-cta="hero-layanan"
                className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-2 font-bold text-ink transition-colors hover:text-brand-700 active:text-brand-800"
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

        {/*
          Foto gedung: di bawah teks pada ponsel (memudar ke atas), di kanan pada desktop
          (memudar ke kiri, supaya judul tetap di atas latar terang dan kontrasnya aman).
        */}
        <div className="relative mt-10 h-[280px] sm:h-[380px] lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:h-auto lg:w-[62%]">
          <Photo
            name="hospital-building"
            alt={hero.photoAlt}
            sizes="(min-width: 1024px) 62vw, 100vw"
            priority
            className="h-full w-full [mask-image:linear-gradient(to_bottom,transparent_0%,black_30%)] lg:[mask-image:linear-gradient(to_right,transparent_0%,transparent_12%,rgb(0_0_0/0.5)_34%,black_52%)]"
            imgClassName="object-[72%_40%] lg:object-[85%_30%]"
          />
          <Blades />
        </div>
      </div>

      {/* Panel komitmen: menumpuk di tepi bawah foto. Bayangan = panel ini lapisan paling depan. */}
      <div className="relative z-10 mx-auto -mt-16 max-w-[1240px] px-5 sm:px-8 lg:-mt-[110px]">
        <ul className="grid rounded-[22px] border border-line bg-white shadow-panel sm:grid-cols-2 xl:grid-cols-4">
          {hero.commitments.map((c, i) => (
            <li
              key={c.title}
              /* Ponsel–lg: ikon di kiri, judul dan teks di kanan.
                 xl (4 kolom): ikon sejajar judul, teks di bawah selebar kartu, jadi tidak ada baris ikon yang kosong. */
              className={`grid grid-cols-[auto_1fr] gap-x-4 p-5 sm:p-6 lg:p-7 xl:gap-x-3 xl:gap-y-3 xl:p-6 ${i ? "border-t border-line sm:border-t-0" : ""} ${
                i % 2 ? "sm:border-l" : ""
              } ${i > 1 ? "sm:border-t xl:border-t-0" : ""} ${i === 2 ? "xl:border-l" : ""} border-line`}
            >
              <Icon3D name={c.icon} size={48} className="row-span-2 xl:row-span-1 xl:size-10" />
              <p className="text-[1rem] leading-snug font-bold xl:self-center xl:text-[0.9375rem]">{c.title}</p>
              <p className="mt-1 text-[0.875rem] leading-relaxed text-ink-soft xl:col-span-2 xl:mt-0">{c.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
