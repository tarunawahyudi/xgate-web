import { Icon3D } from "@/components/brand/Icon3D";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { security } from "@/content/landing";

/** Foto di kanan dengan tepi bilah (cermin hero), empat komitmen data di kiri. */
export function Security() {
  return (
    <section id="keamanan" aria-labelledby="keamanan-title" className="py-20 md:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <SectionHeading id="keamanan-title" kicker={security.kicker} title={security.title} />
          <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {security.points.map((p) => (
              <li key={p.title} className="group flex gap-4">
                <Icon3D name={p.icon} size={56} />
                <div>
                  <h3 className="font-bold">{p.title}</h3>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-ink-soft">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <Photo
          name="server-rack"
          alt={security.photoAlt}
          sizes="(min-width: 1024px) 36vw, 100vw"
          className="clip-blade-left order-first aspect-[4/3] rounded-r-[24px] lg:order-none lg:aspect-[4/5]"
          imgClassName="object-[60%_50%]"
        />
      </Container>
    </section>
  );
}
