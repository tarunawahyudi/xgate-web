import { site } from "@/config/site";

/** Tautan wa.me dengan pesan terisi. */
export function whatsappUrl(message: string = site.whatsappMessage): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Tautan jangkar ke section di halaman utama, aman dari halaman lain. */
export function sectionHref(id: string): string {
  return `/#${id}`;
}

/** Path aset di public/ dengan basePath (dibutuhkan untuk <img>/url() mentah). */
export function asset(path: string): string {
  return `${site.basePath}${path}`;
}
