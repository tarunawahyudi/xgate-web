import { images, type ImageName } from "@/content/images.generated";
import { asset } from "@/lib/links";

type Props = {
  name: ImageName;
  alt: string;
  /** Atribut sizes, mis. "(min-width: 1024px) 40vw, 100vw". */
  sizes: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  /** Overlay hijau seragam agar foto menyatu dengan brand. */
  tint?: "soft" | "deep" | "none";
};

/**
 * <picture> AVIF + WebP dengan srcset. Static export tidak punya image optimizer,
 * jadi varian ukuran dibuat saat build oleh scripts/optimize-images.mjs.
 */
export function Photo({ name, alt, sizes, priority, className = "", imgClassName = "", tint = "soft" }: Props) {
  const img = images[name];
  const set = (ext: string) => img.widths.map((w) => `${asset(`/images/${name}-${w}.${ext}`)} ${w}w`).join(", ");
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <picture>
        <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
        <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
        <img
          src={asset(`/images/${name}-${img.widths[1] ?? img.widths[0]}.webp`)}
          alt={alt}
          width={img.width}
          height={img.height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className={`h-full w-full object-cover saturate-[0.82] ${imgClassName}`}
        />
      </picture>
      {tint !== "none" && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            tint === "deep"
              ? "bg-[linear-gradient(160deg,rgb(2_44_34/0.55),rgb(6_78_59/0.78))]"
              : "bg-[linear-gradient(160deg,rgb(16_185_129/0.10),rgb(6_78_59/0.32))] mix-blend-multiply"
          }`}
        />
      )}
    </div>
  );
}
