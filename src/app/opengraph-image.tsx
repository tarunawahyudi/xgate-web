import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const dynamic = "force-static";
export const alt = `${site.productName}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Gambar Open Graph statis: simbol X, nama, headline layanan, latar navy ke biru brand. */
export default function OgImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        background: "linear-gradient(125deg, #111A4A 0%, #183FB8 60%, #3B2FB0 100%)",
        color: "white",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <svg width="96" height="80" viewBox="0 0 120 100">
          <polygon points="8,8 34,8 55,44 29,44" fill="#7DB6FB" />
          <polygon points="8,92 34,92 55,56 29,56" fill="#BFDBFE" />
          <polygon points="112,8 86,8 65,44 91,44" fill="#C4BCFF" />
          <polygon points="112,92 86,92 65,56 91,56" fill="#9A8FF5" />
        </svg>
        <span style={{ fontSize: 52, fontWeight: 800, letterSpacing: -1 }}>{site.productName}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <span style={{ fontSize: 66, fontWeight: 800, lineHeight: 1.06, letterSpacing: -2, maxWidth: 1000 }}>
          Solusi Integrasi SATUSEHAT tanpa ganti sistem yang sudah ada
        </span>
        <span style={{ fontSize: 30, color: "#DCE6FE", maxWidth: 960 }}>
          Layanan integrasi untuk rumah sakit dan klinik: audit, pemetaan kode, go-live, dan pemantauan harian.
        </span>
      </div>

      <span style={{ fontSize: 24, color: "#DCE6FE" }}>Konsultasi awal 30 menit, gratis.</span>
    </div>,
    size,
  );
}
