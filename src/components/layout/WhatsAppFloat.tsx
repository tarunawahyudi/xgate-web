import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";
import { common } from "@/content/common";
import { whatsappUrl } from "@/lib/links";

/** Tombol WhatsApp melayang, hanya desktop (mobile memakai bar aksi bawah). */
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener"
      data-cta="float-whatsapp"
      aria-label={common.whatsappFloat}
      className="fixed right-6 bottom-6 z-30 hidden size-14 place-items-center rounded-full bg-green-700 text-white shadow-lift transition hover:bg-green-800 active:scale-95 md:grid"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
