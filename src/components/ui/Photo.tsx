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
};

/**
 * <picture> AVIF + WebP dengan srcset. Static export tidak punya image optimizer,
 * jadi varian ukuran dibuat saat build oleh scripts/optimize-images.mjs.
 * Foto tampil dengan warna asli: kredibilitas datang dari foto yang terlihat nyata.
 */
export function Photo({ name, alt, sizes, priority, className = "", imgClassName = "" }: Props) {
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
          decoding={priority ? "sync" : "async"}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </picture>
    </div>
  );
}
