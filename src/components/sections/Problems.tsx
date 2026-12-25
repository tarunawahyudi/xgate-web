import { Icon3D } from "@/components/brand/Icon3D";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { problems } from "@/content/landing";

/**
 * "Apakah ini terjadi di faskes Anda?": empat kondisi yang langsung dikenali pimpinan faskes.
 * Band navy menandai masalah sebelum section solusi. Dua varian kartu untuk dibandingkan
 * pemilik brand: "photo" (foto petugas selebar kartu) dan "icon" (ikon 3D benda nyata).
 * Judul dan kalimat penutup bertumpuk di atas, empat kartu sejajar di bawahnya.
 */
/** Ganti ke "icon" untuk kembali ke versi ikon 3D. */
const VARIANT: "photo" | "icon" = "photo";

export function Problems() {
  return (
    <section id="masalah" aria-labelledby="masalah-title" className="on-dark bg-navy-900 py-20 text-white md:py-28">
      <Container>
        <SectionHeading id="masalah-title" kicker={problems.kicker} title={problems.title} tone="dark">
          <p className="mt-5 text-lg font-semibold text-brand-100">{problems.closing}</p>
        </SectionHeading>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-14 xl:grid-cols-4">
          {problems.items.map((p) => (
            <li key={p.title} className="flex flex-col overflow-hidden rounded-[20px] bg-white text-ink">
              {VARIANT === "photo" ? (
                <Photo
                  name={p.photo}
                  alt={p.photoAlt}
                  sizes="(min-width: 1280px) 290px, (min-width: 640px) 45vw, 92vw"
                  className="aspect-[16/9] sm:aspect-[4/3]"
                  imgClassName="absolute inset-0 size-full object-cover"
                />
              ) : (
                <Icon3D name={p.icon} tile size={64} className="mx-6 mt-6 sm:mx-7 sm:mt-7" />
              )}
              <div className={`px-6 pb-6 sm:px-7 sm:pb-7 ${VARIANT === "photo" ? "pt-5 sm:pt-6" : "pt-6"}`}>
                <p className="text-[1.0625rem] leading-snug font-bold xl:min-h-[3lh]">{p.title}</p>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
