import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { flow } from "@/content/landing";
import { asset } from "@/lib/links";

/*
 * Diagram alur: Fasilitas → XGATE Gateway → SATUSEHAT.
 * Tiap simpul berupa ilustrasi benda nyata (gedung + monitor SIMRS, server berlogo XGATE,
 * awan platform bersimbol SATUSEHAT), dihubungkan garis putus-putus yang bergerak searah data.
 * Ilustrasi digambar khusus dengan palet logo; ukurannya tetap 240×170 agar ketiganya sejajar.
 */

const W = 240;
const H = 170;

function Ground({ cx = 120 }: { cx?: number }) {
  return <ellipse cx={cx} cy="161" rx="96" ry="7" fill="#E4EBFB" />;
}

/** Gedung rumah sakit dengan monitor SIMRS di depannya. */
function FacilityArt() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="max-w-full" aria-hidden="true">
      <defs>
        <linearGradient id="flow-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E6EDFC" />
        </linearGradient>
      </defs>
      <Ground />
      <rect x="40" y="44" width="112" height="114" rx="6" fill="url(#flow-wall)" stroke="#C9D6F3" strokeWidth="1.5" />
      <rect x="34" y="36" width="124" height="14" rx="5" fill="#2F6BF5" />
      <rect x="80" y="8" width="32" height="32" rx="8" fill="#2F6BF5" />
      <path d="M92.5 14h7v7.5h7.5v7h-7.5v7.5h-7v-7.5H85v-7h7.5Z" fill="#fff" />
      {[52, 87, 122].flatMap((x) =>
        [62, 88, 114].map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="18" height="14" rx="2" fill="#9CC7FF" />),
      )}
      <rect x="85" y="130" width="22" height="28" rx="3" fill="#3B4FE0" />
      {/* Monitor SIMRS */}
      <rect x="146" y="94" width="70" height="46" rx="6" fill="#111A4A" />
      <rect x="151" y="99" width="60" height="36" rx="3" fill="#2F6BF5" />
      <text x="181" y="122" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff" letterSpacing="0.5">
        SIMRS
      </text>
      <rect x="177" y="140" width="8" height="11" fill="#111A4A" />
      <rect x="166" y="150" width="30" height="6" rx="3" fill="#111A4A" />
    </svg>
  );
}

/** Server XGATE Gateway: lemari server navy dengan pelat logo X. */
function GatewayArt() {
  return (
    <div className="relative max-w-full" style={{ width: W, height: H }}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="max-w-full" aria-hidden="true">
        <Ground cx={124} />
        <path d="M170 24 184 33v117l-14 7Z" fill="#0B1236" />
        <rect x="70" y="18" width="100" height="140" rx="10" fill="#111A4A" />
        <rect x="70" y="18" width="100" height="140" rx="10" fill="none" stroke="#2E3D8F" strokeWidth="1.5" />
        <rect x="94" y="30" width="52" height="46" rx="11" fill="#fff" />
        {[90, 110, 130].map((y, i) => (
          <g key={y}>
            <rect x="82" y={y} width="76" height="15" rx="3" fill="#26337A" />
            <circle cx="92" cy={y + 7.5} r="3" fill={i === 0 ? "#4ADE80" : "#8FB4FF"} />
            <path d={`M104 ${y + 5}h44M104 ${y + 10}h44`} stroke="#3B4FE0" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        ))}
      </svg>
      <Logo variant="symbol" className="absolute top-[37px] left-[101px] h-8 w-[38px]" />
    </div>
  );
}

/** Platform SATUSEHAT: awan dengan simbol resminya. */
function PlatformArt({ logo }: { logo: { src: string; width: number; height: number } }) {
  return (
    <div className="relative max-w-full" style={{ width: W, height: H }}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="max-w-full" aria-hidden="true">
        <Ground />
        <g fill="#EEF3FC" stroke="#C9D6F3" strokeWidth="1.5">
          <circle cx="82" cy="102" r="32" />
          <circle cx="124" cy="80" r="42" />
          <circle cx="164" cy="106" r="28" />
          <rect x="50" y="104" width="142" height="40" rx="20" />
        </g>
        {/* Menutup garis dalam supaya awan terbaca satu bentuk. */}
        <g fill="#EEF3FC">
          <circle cx="82" cy="102" r="30.5" />
          <circle cx="124" cy="80" r="40.5" />
          <circle cx="164" cy="106" r="26.5" />
          <rect x="51.5" y="105.5" width="139" height="37" rx="18.5" />
        </g>
      </svg>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(logo.src)}
        alt=""
        width={logo.width}
        height={logo.height}
        loading="lazy"
        className="absolute top-[76px] left-1/2 size-12 -translate-x-1/2"
      />
    </div>
  );
}

/** Garis penghubung: mendatar di desktop, menurun di ponsel. Labelnya juga ada di poin simpul (aria-hidden). */
function Link({ label }: { label: string }) {
  return (
    <div aria-hidden="true">
      <div className="hidden h-full flex-col items-center pt-[62px] lg:flex">
        <span className="text-[0.8125rem] font-bold whitespace-nowrap text-brand-700">{label}</span>
        <svg viewBox="0 0 120 16" preserveAspectRatio="none" className="mt-2 h-4 w-full" fill="none">
          <path className="flow-dash" d="M2 8h106" stroke="#2F6BF5" strokeWidth="2.5" strokeDasharray="8 4" />
          <path d="m106 2 8 6-8 6" stroke="#2F6BF5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="flex items-center justify-center gap-3 py-6 lg:hidden">
        <svg viewBox="0 0 16 64" className="h-16 w-4" fill="none">
          <path className="flow-dash" d="M8 2v52" stroke="#2F6BF5" strokeWidth="2.5" strokeDasharray="8 4" />
          <path d="m2 52 6 8 6-8" stroke="#2F6BF5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="text-[0.875rem] font-bold text-brand-700">{label}</span>
      </div>
    </div>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 16 16" className="mt-[3px] size-4 shrink-0 text-brand-700" fill="none" aria-hidden="true">
      <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Flow() {
  const [facility, gateway, platform] = flow.nodes;
  const arts = [<FacilityArt key="f" />, <GatewayArt key="g" />, <PlatformArt key="p" logo={platform.logo} />];
  return (
    <section id="cara-kerja" aria-labelledby="cara-kerja-title" className="py-20 md:py-28">
      <Container>
        <SectionHeading id="cara-kerja-title" kicker={flow.kicker} title={flow.title}>
          <p className="mt-4 max-w-[60ch] text-ink-soft">{flow.simrsNote}</p>
        </SectionHeading>

        <ol className="mt-12 grid lg:mt-16 lg:grid-cols-[1fr_minmax(110px,150px)_1fr_minmax(110px,150px)_1fr]">
          {[facility, gateway, platform].map((n, i) => (
            <li key={n.name} className="contents">
              {i > 0 && <Link label={flow.links[i - 1]} />}
              <div className="flex flex-col items-center text-center">
                {arts[i]}
                <h3 className={`mt-6 text-xl font-extrabold ${i === 1 ? "text-brand-700" : ""}`}>{n.name}</h3>
                <p className="mt-1 max-w-[30ch] text-[0.9375rem] text-ink-soft">{n.detail}</p>
                <ul className="mt-4 grid gap-1.5 text-left text-[0.9375rem] font-semibold">
                  {n.points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <Check />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-col gap-4 rounded-[18px] bg-paper p-5 sm:p-6 lg:flex-row lg:items-center lg:gap-8">
          <h3 className="shrink-0 text-[0.9375rem] font-bold text-ink">{flow.coverageLabel}</h3>
          <ul className="flex flex-wrap gap-2">
            {flow.coverage.map((c) => (
              <li
                key={c}
                className="rounded-[10px] border border-line bg-white px-3.5 py-2 text-[0.9375rem] font-semibold text-ink"
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
