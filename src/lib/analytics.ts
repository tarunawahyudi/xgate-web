import { site } from "@/config/site";

type Props = Record<string, string | number | boolean>;

declare global {
  interface Window {
    plausible?: ((event: string, opts?: { props?: Props }) => void) & { q?: unknown[] };
    umami?: { track: (event: string, data?: Props) => void };
  }
}

/**
 * Kirim event ke Plausible/Umami jika aktif. Event sebelum skrip termuat
 * diantrekan (Plausible) atau diabaikan dengan aman.
 */
export function track(event: string, props: Props = {}) {
  if (typeof window === "undefined") return;
  const { provider } = site.analytics;
  if (provider === "plausible") {
    window.plausible =
      window.plausible ||
      Object.assign(
        (...args: unknown[]) => {
          (window.plausible!.q = window.plausible!.q || []).push(args);
        },
        { q: [] as unknown[] },
      );
    window.plausible(event, { props });
  } else if (provider === "umami") {
    window.umami?.track(event, props);
  }
}

export const events = {
  whatsapp: "Klik WhatsApp",
  demo: "Klik Jadwalkan Demo",
  form: "Form Terkirim",
  video: "Video Diputar",
  simulation: "Simulasi Diputar",
} as const;
