import { Icon3D } from "@/components/brand/Icon3D";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { security } from "@/content/landing";
import { asset } from "@/lib/links";

type NodeKind = (typeof security.path.nodes)[number]["kind"];

/** Penanda tiap titik jalur: ikon 3D untuk database, logo asli untuk XGATE dan SATUSEHAT. */
function NodeMark({ kind }: { kind: NodeKind }) {
  if (kind === "gateway") {
    return (
      <span className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-white">
        <Logo variant="symbol" className="h-6 w-7" />
      </span>
    );
  }
  if (kind === "satusehat") {
    return (
      <span className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/images/satusehat-symbol.png")} alt="" width={28} height={28} className="size-7" />
      </span>
    );
  }
  return (
    <span className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-white/10">
      <Icon3D name="server" size={34} tone={kind === "replica" ? "violet" : "blue"} />
    </span>
  );
}

/** Garis putus-putus vertikal antar titik, sejajar tengah penanda (lebar 48px). Memanjang mengisi panel. */
function PathLink({ label }: { label: string }) {
  return (
    <li aria-hidden="true" className="flex min-h-10 flex-1 items-center gap-4">
      <span className="flex w-12 shrink-0 justify-center self-stretch py-1.5">
        <span className="w-0 border-l-2 border-dashed border-[#7FA6FF]" />
      </span>
      <span className="text-[0.8125rem] font-bold text-brand-100">{label}</span>
    </li>
  );
}

/**
 * Keamanan: panel navy berisi jalur data (database utama → replika → XGATE → SATUSEHAT)
 * supaya pembaca melihat bahwa database utama tidak disentuh, lalu empat komitmen
 * sebagai kartu putih dengan ubin ikon, sama seperti kartu di section lain.
 */
export function Security() {
  const { path } = security;
  return (
    <section id="keamanan" aria-labelledby="keamanan-title" className="py-20 md:py-28">
      <Container>
        <SectionHeading id="keamanan-title" kicker={security.kicker} title={security.title} />

        <div className="mt-12 grid gap-5 lg:mt-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-6">
          <figure className="on-dark relative flex flex-col overflow-hidden rounded-[24px] bg-navy-900 p-6 text-white sm:p-8 lg:p-10">
            <span
              aria-hidden="true"
              className="skew-blade pointer-events-none absolute -top-10 right-10 h-48 w-10 bg-white/[0.04]"
            />
            <span
              aria-hidden="true"
              className="skew-blade pointer-events-none absolute -top-10 right-24 h-48 w-10 bg-white/[0.03]"
            />
            <figcaption className="relative text-[0.8125rem] font-bold text-brand-100">{path.label}</figcaption>
            <ol className="relative mt-6 flex flex-1 flex-col">
              {path.nodes.map((n, i) => (
                <FragmentRow key={n.kind} last={i === path.nodes.length - 1} link={path.links[i]}>
                  <li className="flex items-center gap-4">
                    <NodeMark kind={n.kind} />
                    <div>
                      <p className="leading-snug font-bold">{n.name}</p>
                      <p className="mt-0.5 text-[0.875rem] text-white/70">{n.detail}</p>
                    </div>
                  </li>
                </FragmentRow>
              ))}
            </ol>
          </figure>

          <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            {security.points.map((p) => (
              <li
                key={p.title}
                className="relative flex flex-col overflow-hidden rounded-[20px] border border-line bg-white p-6 sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="skew-blade pointer-events-none absolute -top-6 right-5 h-24 w-6 bg-brand-50"
                />
                <Icon3D name={p.icon} tile size={56} className="relative" />
                <h3 className="relative mt-5 text-[1.0625rem] leading-snug font-bold">{p.title}</h3>
                <p className="relative mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/** Satu titik jalur, diikuti garis penghubung kecuali titik terakhir. */
function FragmentRow({ children, last, link }: { children: React.ReactNode; last: boolean; link?: string }) {
  return (
    <>
      {children}
      {!last && link && <PathLink label={link} />}
    </>
  );
}
