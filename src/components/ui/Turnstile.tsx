"use client";

import { useEffect, useRef } from "react";

type TurnstileApi = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  remove: (id: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SCRIPT_URL = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
/** Lebar minimal ukuran "flexible"; di bawah ini dipakai ukuran "compact". */
const FLEXIBLE_MIN_WIDTH = 300;

let loading: Promise<TurnstileApi> | undefined;

function loadTurnstile(): Promise<TurnstileApi> {
  loading ??= new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement("script");
    const abort = () => {
      loading = undefined;
      script.remove();
      reject(new Error("Turnstile gagal dimuat"));
    };
    script.src = SCRIPT_URL;
    script.async = true;
    script.onload = () => (window.turnstile ? resolve(window.turnstile) : abort());
    script.onerror = abort;
    document.head.append(script);
  });
  return loading;
}

type Props = {
  siteKey: string;
  /** Token kosong berarti belum atau tidak lagi terverifikasi. */
  onToken: (token: string) => void;
  onFailed: (failed: boolean) => void;
};

/**
 * Widget Cloudflare Turnstile. Skrip baru dimuat saat form mendekati layar, agar tidak
 * membebani muat awal. Token hanya berlaku sekali: ganti `key` untuk meminta token baru.
 */
export function Turnstile({ siteKey, onToken, onFailed }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let widget: string | undefined;
    let cancelled = false;

    async function mount(target: HTMLElement) {
      try {
        const api = await loadTurnstile();
        if (cancelled) return;
        widget = api.render(target, {
          sitekey: siteKey,
          action: "konsultasi",
          language: "id",
          theme: "light",
          size: target.clientWidth < FLEXIBLE_MIN_WIDTH ? "compact" : "flexible",
          callback: (token: string) => {
            onFailed(false);
            onToken(token);
          },
          "expired-callback": () => onToken(""),
          "error-callback": () => {
            onToken("");
            onFailed(true);
            return true;
          },
        });
      } catch {
        if (!cancelled) onFailed(true);
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        void mount(el);
      },
      { rootMargin: "600px" },
    );
    observer.observe(el);

    return () => {
      cancelled = true;
      observer.disconnect();
      if (widget) window.turnstile?.remove(widget);
      onToken("");
    };
  }, [siteKey, onToken, onFailed]);

  // Tinggi dipesan sesuai ukuran widget (compact 140px, flexible 65px) agar form tidak bergeser.
  return <div ref={ref} className="min-h-[140px] leading-[0] min-[420px]:min-h-[65px]" />;
}
