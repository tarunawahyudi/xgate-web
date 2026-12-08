import { ImageResponse } from "next/og";
import { ECG_COMPLEX } from "@/components/brand/ecg";
import { site } from "@/config/site";

export const dynamic = "force-static";
export const alt = `${site.productName}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Gambar Open Graph statis (dibuat saat build): logo, headline, garis denyut, latar --grad-deep. */
export default function OgImage() {
  const grid =
    "linear-gradient(rgba(110,231,183,.09) 1px, transparent 1px), linear-gradient(90deg, rgba(110,231,183,.09) 1px, transparent 1px)";
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        background: "linear-gradient(135deg, #022C22, #064E3B 55%, #047857)",
        backgroundImage: `${grid}, linear-gradient(135deg, #022C22, #064E3B 55%, #047857)`,
        backgroundSize: "40px 40px, 40px 40px, 100% 100%",
        color: "white",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <svg width="72" height="72" viewBox="0 0 40 40">
          <rect width="40" height="40" rx="11" fill="#10B981" />
          <path
            d="M8.5 22.5H14.5L17 26L20.5 10.5L24 29.5L26.5 22.5H31.5"
            fill="none"
            stroke="#fff"
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="8.5" cy="22.5" r="2.6" fill="#fff" />
          <circle cx="31.5" cy="22.5" r="2.6" fill="#fff" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1 }}>{site.productName}</span>
          <span style={{ fontSize: 22, color: "#6EE7B7" }}>oleh {site.parentBrand}</span>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <span style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, maxWidth: 980 }}>
          Integrasi SATUSEHAT tanpa ganti SIMRS.
        </span>
        <span style={{ fontSize: 30, color: "#D1FAE5", maxWidth: 940 }}>
          Data rumah sakit dan klinik terkirim lengkap, termasuk IGD dan rawat inap. Cek kepatuhan gratis.
        </span>
      </div>

      <svg width="1056" height="70" viewBox="0 0 1056 70">
        <circle cx="6" cy="44" r="6" fill="#6EE7B7" />
        <path
          d={`M6 44 H440 ${ECG_COMPLEX} H1050`}
          fill="none"
          stroke="#6EE7B7"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="1050" cy="44" r="6" fill="#6EE7B7" />
      </svg>
    </div>,
    size,
  );
}
