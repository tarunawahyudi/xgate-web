import { PulseLine } from "@/components/brand/PulseLine";
import { Wristband } from "@/components/brand/Wristband";
import { m1Note, m1Sections } from "@/content/placeholder";

export default function Home() {
  return (
    <>
      {m1Sections.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          aria-labelledby={`${s.id}-title`}
          className={`mx-auto max-w-[1200px] px-5 sm:px-6 ${i === 0 ? "pt-32 pb-16" : "py-16"}`}
        >
          {i > 0 && <PulseLine className="mb-12" />}
          <Wristband>{`M1 · ${s.id}`}</Wristband>
          {i === 0 ? (
            <h1 id={`${s.id}-title`} className="text-h1 mt-5">
              {s.title}
            </h1>
          ) : (
            <h2 id={`${s.id}-title`} className="text-h2 mt-5">
              {s.title}
            </h2>
          )}
          <p className="mt-3 text-ink-muted">{m1Note}</p>
        </section>
      ))}
    </>
  );
}
