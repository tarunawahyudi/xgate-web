import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { regulation } from "@/content/regulation";

/** Ikon berkas dengan sudut terlipat, penanda bahwa ini dokumen yang dilampirkan. */
function FileIcon() {
  return (
    <svg viewBox="0 0 40 48" className="h-12 w-10 shrink-0" aria-hidden="true">
      <path d="M4 2h22l12 12v30a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z" fill="#EEF3FC" stroke="#C9D6F3" />
      <path d="M26 2v10a2 2 0 0 0 2 2h10" fill="#DCE6FE" stroke="#C9D6F3" />
      <rect x="0" y="26" width="28" height="13" rx="3" fill="#C62F2F" />
      <text x="14" y="35.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#fff" fontFamily="inherit">
        PDF
      </text>
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-4" fill="none" aria-hidden="true">
      <path
        d="M9 3h4v4m0-4L7.5 8.5M12 9.5V12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h2.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Band navy: "ini aturan, bukan promosi". Sumbernya tampil sebagai satu lembar dokumen
 * yang dilampirkan (kartu putih di atas navy), lengkap dengan kutipan pasal yang dirujuk
 * dan tautan ke PDF resmi di JDIH Kemenkes.
 */
export function Regulation() {
  const doc = regulation.document;
  return (
    <section id="regulasi" aria-labelledby="regulasi-title" className="on-dark bg-navy-900 py-20 text-white md:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.35fr] lg:items-center lg:gap-16">
          <SectionHeading id="regulasi-title" kicker={regulation.kicker} title={regulation.title} tone="dark">
            <p className="mt-5 font-semibold text-brand-100">{regulation.closing}</p>
          </SectionHeading>

          <article aria-label={`Lampiran: ${doc.title}`} className="relative">
            {/* Lembar di belakang: kesan berkas yang ditumpuk, bukan kartu biasa. */}
            <span
              aria-hidden="true"
              className="absolute inset-x-5 -bottom-2.5 h-full rounded-[20px] bg-white/15 sm:inset-x-8"
            />
            <div className="relative overflow-hidden rounded-[20px] bg-white text-ink shadow-panel">
              <header className="flex items-start gap-4 border-b border-line p-5 sm:p-7">
                <FileIcon />
                <div className="min-w-0">
                  <p className="text-[0.8125rem] font-bold text-brand-700">{doc.type}</p>
                  <h3 className="mt-0.5 text-[1.125rem] leading-snug font-extrabold">{doc.title}</h3>
                  <p className="mt-1 text-[0.8125rem] text-ink-soft">
                    {doc.publisher} · {doc.format}
                  </p>
                </div>
              </header>

              <ol className="divide-y divide-line">
                {regulation.points.map((p) => (
                  <li key={p.topic} className="grid gap-1.5 px-5 py-5 sm:grid-cols-[112px_1fr] sm:gap-5 sm:px-7">
                    <p className="flex items-baseline gap-2 sm:block">
                      <span className="block text-[0.9375rem] font-extrabold text-ink">{p.code}</span>
                      <span className="block text-[0.8125rem] font-semibold text-ink-soft">{p.topic}</span>
                    </p>
                    <p className="text-[0.9375rem] leading-relaxed text-ink">{p.text}</p>
                  </li>
                ))}
              </ol>

              <div className="border-t border-line bg-paper px-5 py-3 sm:px-7">
                <a
                  href={doc.href}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex min-h-11 items-center gap-2 font-bold text-brand-700 underline decoration-brand-700/30 underline-offset-4 hover:decoration-brand-700 focus-visible:outline-brand-700"
                >
                  {doc.open}
                  <ExternalIcon />
                  <span className="sr-only"> (PDF, membuka tab baru)</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
