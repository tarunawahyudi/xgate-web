import { site } from "@/config/site";

/** Tautan wa.me dengan pesan terisi. */
export function whatsappUrl(message: string = site.whatsappMessage): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Nomor WhatsApp untuk dibaca (+62 812-3456-7890), atau null bila masih placeholder. */
export function whatsappDisplay(): string | null {
  const m = /^62(\d{3})(\d{3,4})(\d{3,5})$/.exec(site.whatsappNumber);
  return m ? `+62 ${m[1]}-${m[2]}-${m[3]}` : null;
}

/** Tautan jangkar ke section di halaman utama, aman dari halaman lain. */
export function sectionHref(id: string): string {
  return `/#${id}`;
}

/** Path aset di public/ dengan basePath (dibutuhkan untuk <img>/url() mentah). */
export function asset(path: string): string {
  return `${site.basePath}${path}`;
}
