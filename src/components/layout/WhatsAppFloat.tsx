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
      className="group fixed right-6 bottom-6 z-30 hidden size-14 place-items-center rounded-full bg-brand-700 text-white shadow-btn transition hover:bg-brand-800 active:scale-95 md:grid"
    >
      <WhatsAppIcon className="size-7" />
      {/* aria-hidden: teksnya sama dengan aria-label tombol. */}
      <span
        aria-hidden="true"
        className="pointer-events-none invisible absolute top-1/2 right-full mr-3 translate-x-1 -translate-y-1/2 rounded-[12px] bg-navy-900 px-3.5 py-2 text-[0.875rem] font-semibold whitespace-nowrap text-white opacity-0 transition duration-200 group-hover:visible group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:visible group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
      >
        {common.whatsappFloat}
      </span>
    </a>
  );
}
