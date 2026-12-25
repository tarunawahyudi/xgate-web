import { Fragment } from "react";
import { Icon3D } from "@/components/brand/Icon3D";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { audience } from "@/content/landing";

/** Kelas statis agar terbaca Tailwind: lebar label kelompok = jumlah kartu di bawahnya. */
const span = { 1: "lg:col-span-1", 2: "lg:col-span-2" } as const;

/**
 * "Untuk siapa": lima jenis faskes dalam satu baris (desktop), dikelompokkan seperti
 * direktori. Label kelompok di atas dengan garis selebar kartunya, jadi pembaca
 * langsung menemukan "kami di sini" tanpa membaca paragraf.
 * Desktop memakai satu grid 5 kolom (label di baris 1, kartu di baris 2) agar
 * semua kartu sama lebar; ponsel dan tablet tampil per kelompok.
 */
export function Audience() {
  const { simrs } = audience;
  const last = simrs.conditions.length - 1;
  return (
    <section id="untuk-siapa" aria-labelledby="untuk-siapa-title" className="pb-20 md:pb-28">
      {/* Berada tepat setelah section putih: dipisah garis, bukan padding ganda. */}
      <Container>
        <div className="border-t border-line pt-20 md:pt-28">
          <SectionHeading
            id="untuk-siapa-title"
            kicker={audience.kicker}
            title={audience.title}
            className="max-w-[62rem]!"
          />

          <div className="mt-12 grid gap-8 lg:mt-14 lg:grid-cols-5 lg:gap-x-5 lg:gap-y-4">
            {audience.groups.map((g) => (
              <div key={g.label} className="grid gap-4 lg:contents">
                <p
                  className={`flex items-center gap-3 text-[0.8125rem] font-bold text-ink-soft lg:row-start-1 ${span[g.items.length]}`}
                >
                  {g.label}
                  <span aria-hidden="true" className="h-px flex-1 bg-line-strong" />
                </p>
                <ul
                  role="list"
                  aria-label={g.label}
                  className={`grid gap-3 sm:gap-4 lg:contents ${g.items.length > 1 ? "sm:grid-cols-2" : ""}`}
                >
                  {g.items.map((it) => (
                    <li
                      key={it.name}
                      className="relative flex items-center gap-4 overflow-hidden rounded-[20px] border border-line bg-white p-4 sm:flex-col sm:items-start sm:gap-0 sm:p-6 lg:row-start-2"
                    >
                      {/* Bilah logo samar di sudut: identitas, bukan dekorasi acak. */}
                      <span
                        aria-hidden="true"
                        className="skew-blade pointer-events-none absolute -top-6 right-5 h-24 w-6 bg-brand-50"
                      />
                      <Icon3D name={it.icon} tile size={56} className="relative" />
                      <p className="relative text-[1.0625rem] leading-snug font-bold text-ink sm:mt-5">{it.name}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Kondisi SIMRS: satu kalimat, tiga kondisi ditebalkan supaya mudah dipindai. */}
          <div className="mt-6 grid items-center gap-5 rounded-[20px] bg-paper p-6 sm:grid-cols-[auto_1fr] sm:gap-6 sm:p-8">
            <Icon3D name="server" tile size={64} />
            <div>
              <p className="text-[0.8125rem] font-bold text-brand-700">{simrs.label}</p>
              <p className="mt-1.5 text-[1.1875rem] leading-snug text-ink-soft sm:text-[1.375rem]">
                {simrs.lead}{" "}
                {simrs.conditions.map((c, i) => (
                  <Fragment key={c}>
                    <strong className="font-bold text-ink">{c}</strong>
                    {i < last - 1 ? ", " : i === last - 1 ? ", maupun " : "."}
                  </Fragment>
                ))}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
