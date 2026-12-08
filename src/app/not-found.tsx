import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { CtaButton } from "@/components/ui/CtaButton";
import { ECG_COMPLEX } from "@/components/brand/ecg";
import { notFound } from "@/content/legal";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan",
  robots: { index: false, follow: false },
};

/** 404: garis EKG "flatline" sebentar, lalu kembali berdetak. */
export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="bg-paper pt-32 pb-24 md:pt-40">
      <Container className="max-w-[820px]!">
        <p className="font-mono text-xs tracking-[0.08em] text-ink-muted">{notFound.code}</p>
        <div
          aria-hidden="true"
          className="mt-6 overflow-hidden rounded-[20px] border border-green-900 bg-green-950 p-4"
        >
          <svg viewBox="0 0 600 80" className="h-20 w-full" fill="none">
            <path d="M0 44 H600" className="nf-flat" stroke="#DC2626" strokeWidth="2" pathLength={1} />
            <path
              d={`M0 44 H360 ${ECG_COMPLEX} H600`}
              className="nf-beat"
              stroke="#34D399"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
            />
          </svg>
        </div>
        <h1 id="nf-title" className="text-h1 mt-8">
          {notFound.title}
        </h1>
        <p className="mt-4 text-lg text-ink-muted">{notFound.text}</p>
        <CtaButton href="/" cta="404-home" size="lg" className="mt-8">
          {notFound.back}
        </CtaButton>
      </Container>
    </section>
  );
}
