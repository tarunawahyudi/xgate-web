import { useId } from "react";

/*
 * Ikon 3D XGATE, digambar khusus untuk situs ini (bukan pustaka ikon).
 * Setiap glyph adalah bentuk padat di grid 48×48, dirender dalam tiga lapis:
 *   1. sisi tebal (glyph yang sama digeser ke kanan bawah, warna indigo gelap),
 *   2. muka dengan gradasi dari logo (biru muda → biru → indigo) dan tepi kilap,
 *   3. detail putih (centang, jendela, garis) di atas muka.
 * Bayangan lantai yang kabur di bawahnya memberi kesan benda berdiri.
 * Alasan: pemilik brand meminta ikon bergaya 3D dengan bayangan; warna mengikuti logo.
 */

type Shape = { d: string; evenOdd?: boolean };
type Detail = { d: string; stroke?: boolean };
type Glyph = { shapes: Shape[]; details: Detail[] };

const glyphs = {
  shield: {
    shapes: [{ d: "M24 3 41 9.5V22c0 11-7.4 19.2-17 23C14.4 41.2 7 33 7 22V9.5Z" }],
    details: [{ d: "M16 23.5 21.8 29.3 32.5 18.3", stroke: true }],
  },
  hospital: {
    shapes: [{ d: "M15 5h18a2 2 0 0 1 2 2v9h5a2 2 0 0 1 2 2v25H6V18a2 2 0 0 1 2-2h5V7a2 2 0 0 1 2-2Z" }],
    details: [
      { d: "M22.4 7.5h3.2v2.7h2.7v3.2h-2.7v2.7h-3.2v-2.7h-2.7v-3.2h2.7Z" },
      { d: "M10.5 21h4v4h-4ZM22 21h4v4h-4ZM33.5 21h4v4h-4ZM10.5 29h4v4h-4ZM33.5 29h4v4h-4ZM20 32h8v11h-8Z" },
    ],
  },
  /** Dokumen bertanda seru: data yang terkirim belum lengkap. */
  docAlert: {
    shapes: [{ d: "M10 3h19l11 11v28a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z" }],
    details: [
      { d: "M14 15h11M14 22h19", stroke: true },
      { d: "M23.5 28v6", stroke: true },
      { d: "M21.7 39.3a1.8 1.8 0 1 1 3.6 0 1.8 1.8 0 0 1-3.6 0Z" },
    ],
  },
  /** Keyboard: staf mengetik ulang. */
  keyboard: {
    shapes: [{ d: "M3 14a3 3 0 0 1 3-3h36a3 3 0 0 1 3 3v21a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Z" }],
    details: [
      {
        d: "M8 16h5v4.5H8ZM15.5 16h5v4.5h-5ZM23 16h5v4.5h-5ZM30.5 16h5v4.5h-5ZM38 16h3v4.5h-3ZM8 23h5v4.5H8ZM15.5 23h5v4.5h-5ZM23 23h5v4.5h-5ZM30.5 23h5v4.5h-5ZM38 23h3v4.5h-3ZM14 30h20v4H14Z",
      },
    ],
  },
  /** Kaca pembesar bertanda tanya: tidak tahu data mana yang gagal. */
  search: {
    shapes: [
      { d: "M20 3a17 17 0 1 1 0 34 17 17 0 0 1 0-34Z" },
      { d: "M31.5 34.3 34.3 31.5 45 42.2a2 2 0 0 1 0 2.8l-.1.1a2 2 0 0 1-2.8 0Z" },
    ],
    details: [
      { d: "M15 15a5 5 0 1 1 6.8 4.7c-1.1.4-1.8 1.4-1.8 2.6v1.2", stroke: true },
      { d: "M18.2 29.2a1.8 1.8 0 1 1 3.6 0 1.8 1.8 0 0 1-3.6 0Z" },
    ],
  },
  /** Jam pasir: vendor lambat. */
  hourglass: {
    shapes: [
      { d: "M8 3h32v5H8Z" },
      { d: "M8 40h32v5H8Z" },
      { d: "M11 8h26c0 8.5-6 12.5-9.5 16 3.5 3.5 9.5 7.5 9.5 16H11c0-8.5 6-12.5 9.5-16C17 20.5 11 16.5 11 8Z" },
    ],
    details: [
      { d: "M16.5 12.5h15c-1.6 3.3-4.6 5.7-7.5 8-2.9-2.3-5.9-4.7-7.5-8Z" },
      { d: "M17 37c1.6-3.2 4.4-5 7-6 2.6 1 5.4 2.8 7 6Z" },
    ],
  },
  /** RSUD: gedung pemerintahan (atap segitiga, pilar) dengan palang. */
  civic: {
    shapes: [{ d: "M24 4 44 14.5V18H4v-3.5Z" }, { d: "M7 20h34v19H7Z" }, { d: "M4 40.5h40V45H4Z" }],
    details: [
      { d: "M10.5 23h3.5v13h-3.5ZM34 23h3.5v13H34Z" },
      { d: "M22.3 23.5h3.4v3.6h3.6v3.4h-3.6v3.6h-3.4v-3.6h-3.6v-3.4h3.6Z" },
    ],
  },
  /** Klinik utama: bangunan kecil beratap pelana, palang di dinding, pintu. */
  clinic: {
    shapes: [{ d: "M24 5 43 19.5V43a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V19.5Z" }],
    details: [{ d: "M22.2 17h3.6v3.8h3.8v3.6h-3.8v3.8h-3.6v-3.8h-3.8v-3.6h3.8Z" }, { d: "M19.5 33h9v12h-9Z" }],
  },
  /** Klinik pratama: tas P3K, layanan kesehatan tingkat pertama. */
  kit: {
    shapes: [
      { d: "M16.5 8a3 3 0 0 1 3-3h9a3 3 0 0 1 3 3v6h-4V9h-7v5h-4Z" },
      { d: "M5 17a3 3 0 0 1 3-3h32a3 3 0 0 1 3 3v24a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3Z" },
    ],
    details: [{ d: "M21.5 20.5h5v6h6v5h-6v6h-5v-6h-6v-5h6Z" }],
  },
  /** Laboratorium: labu Erlenmeyer dengan cairan. */
  flask: {
    shapes: [{ d: "M17 4h14v4h-2.5v10.5l12.3 19.6A4.5 4.5 0 0 1 37 45H11a4.5 4.5 0 0 1-3.8-6.9l12.3-19.6V8H17Z" }],
    details: [{ d: "M14.6 32h18.8", stroke: true }, { d: "M20 37.5a2 2 0 1 1 0 .01ZM27.5 39a1.6 1.6 0 1 1 0 .01Z" }],
  },
  link: {
    shapes: [
      { d: "M5 15a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3Z" },
      { d: "M20 21.5h10v5H20Z" },
      { d: "M35 13a11 11 0 1 1 0 22 11 11 0 0 1 0-22Z" },
    ],
    details: [
      { d: "M10 19h8M10 24h8M10 29h5", stroke: true },
      { d: "M30.5 24.2l3.3 3.3 5.8-6.2", stroke: true },
    ],
  },
  headset: {
    shapes: [
      { d: "M6 26C6 15 14 6 24 6s18 9 18 20h-5c0-8.3-5.8-15-13-15s-13 6.7-13 15Z" },
      { d: "M5 25a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3Z" },
      { d: "M33 25a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3Z" },
      { d: "M38 37v2c0 3.3-2.7 6-6 6h-5v-4h5c1.1 0 2-.9 2-2v-2Z" },
      { d: "M21 39.5h7a2.5 2.5 0 0 1 0 5h-7a2.5 2.5 0 0 1 0-5Z" },
    ],
    details: [{ d: "M9 27v6M39 27v6", stroke: true }],
  },
  clipboard: {
    shapes: [
      { d: "M12 7h24a4 4 0 0 1 4 4v30a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4V11a4 4 0 0 1 4-4Z" },
      { d: "M18 3h12a2 2 0 0 1 2 2v6H16V5a2 2 0 0 1 2-2Z" },
    ],
    details: [{ d: "M15 20l2.5 2.5 4-4.5M25 20.5h9M15 30l2.5 2.5 4-4.5M25 30.5h9", stroke: true }],
  },
  server: {
    shapes: [
      { d: "M9 5h30a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z" },
      { d: "M9 20h30a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3Z" },
      { d: "M9 35h30a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3v-4a3 3 0 0 1 3-3Z" },
    ],
    details: [
      { d: "M12 11.5h10M12 26.5h10M12 40h10", stroke: true },
      {
        d: "M34 9.7a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6ZM34 24.7a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6ZM34 38.2a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6Z",
      },
    ],
  },
  monitor: {
    shapes: [
      { d: "M7 6h34a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4Z" },
      { d: "M20 35h8v5h5a2 2 0 0 1 0 4H15a2 2 0 0 1 0-4h5Z" },
    ],
    details: [{ d: "M9 22h7l3-7 5 13 3.5-8H39", stroke: true }],
  },
  calendar: {
    shapes: [
      { d: "M10 9h28a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V13a4 4 0 0 1 4-4Z" },
      { d: "M14 4h4v10h-4ZM30 4h4v10h-4Z" },
    ],
    details: [
      { d: "M11 19h26", stroke: true },
      { d: "M17 31l4.5 4.5 9-9.5", stroke: true },
    ],
  },
  lock: {
    shapes: [
      { d: "M14 21v-5.5a10 10 0 0 1 20 0V21h-5v-5.5a5 5 0 0 0-10 0V21Z" },
      { d: "M11 20h26a4 4 0 0 1 4 4v17a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4V24a4 4 0 0 1 4-4Z" },
    ],
    details: [{ d: "M24 28a3.2 3.2 0 0 1 1.6 6V38h-3.2v-4A3.2 3.2 0 0 1 24 28Z" }],
  },
  document: {
    shapes: [{ d: "M11 3h18l10 10v28a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Z" }],
    details: [{ d: "M29 3v10h10" }, { d: "M14 23h18M14 30h18M14 37h11", stroke: true }],
  },
  refresh: {
    shapes: [
      { d: "M24 5a19 19 0 0 1 17.2 11l3.8-2v12l-10.5-5.8 3.2-1.7A13.5 13.5 0 0 0 10.6 20L5.4 18.4A19 19 0 0 1 24 5Z" },
      { d: "M24 43A19 19 0 0 1 6.8 32L3 34V22l10.5 5.8-3.2 1.7A13.5 13.5 0 0 0 37.4 28l5.2 1.6A19 19 0 0 1 24 43Z" },
    ],
    details: [{ d: "M19 24.5l3.5 3.5 7-7.5", stroke: true }],
  },
  team: {
    shapes: [
      { d: "M17 6a7 7 0 1 1 0 14 7 7 0 0 1 0-14Z" },
      { d: "M33 10a6 6 0 1 1 0 12 6 6 0 0 1 0-12Z" },
      { d: "M3 42c0-8.8 6.3-15 14-15s14 6.2 14 15Z" },
      { d: "M27.5 28.6c1.7-.9 3.5-1.6 5.5-1.6 6.6 0 12 5.4 12 13v2H33c0-5.4-2-10.1-5.5-13.4Z" },
    ],
    details: [],
  },
} satisfies Record<string, Glyph>;

export type IconName = keyof typeof glyphs;

type Props = {
  name: IconName;
  /** Lebar dalam px (tinggi mengikuti). */
  size?: number;
  /** blue = biru logo; violet = indigo logo (dipakai untuk layanan setelah go-live). */
  tone?: "blue" | "violet";
  /** Ubin lembut di belakang ikon, untuk daftar layanan. */
  tile?: boolean;
  className?: string;
};

const palette = {
  blue: { face: ["#9CC7FF", "#2F6BF5", "#3B4FE0"], side: ["#2443B8", "#1A2A86"], tile: ["#F3F7FF", "#DCE6FE"] },
  violet: { face: ["#C4BCFF", "#6E5EE8", "#4A36C9"], side: ["#3A2AA6", "#251A78"], tile: ["#F6F4FF", "#E4E0FC"] },
} as const;

export function Icon3D({ name, size = 56, tone = "blue", tile = false, className = "" }: Props) {
  const uid = useId().replace(/:/g, "");
  const g: Glyph = glyphs[name];
  const p = palette[tone];
  const face = `${uid}-face`;
  const side = `${uid}-side`;
  const tileId = `${uid}-tile`;
  const blur = `${uid}-blur`;

  const shapes = (fill: string, extra?: React.SVGProps<SVGPathElement>) =>
    g.shapes.map((s, i) => (
      <path key={i} d={s.d} fill={fill} fillRule={s.evenOdd ? "evenodd" : undefined} {...extra} />
    ));

  return (
    <svg
      viewBox="0 0 72 72"
      width={size}
      height={size}
      className={`icon3d shrink-0 overflow-visible ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={face} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={p.face[0]} />
          <stop offset="0.45" stopColor={p.face[1]} />
          <stop offset="1" stopColor={p.face[2]} />
        </linearGradient>
        <linearGradient id={side} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={p.side[0]} />
          <stop offset="1" stopColor={p.side[1]} />
        </linearGradient>
        <linearGradient id={tileId} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor={p.tile[0]} />
          <stop offset="1" stopColor={p.tile[1]} />
        </linearGradient>
        <filter id={blur} x="-50%" y="-200%" width="200%" height="500%">
          <feGaussianBlur stdDeviation="2.6" />
        </filter>
      </defs>

      {tile && (
        <rect x="1" y="1" width="70" height="70" rx="18" fill={`url(#${tileId})`} stroke="#fff" strokeWidth="1.5" />
      )}

      <ellipse cx="38" cy="63" rx="21" ry="3.8" fill="#111A4A" opacity="0.26" filter={`url(#${blur})`} />

      <g transform="translate(12 9)">
        <g transform="translate(2.4 3.6)">{shapes(`url(#${side})`)}</g>
        <g transform="translate(1.6 2.4)">{shapes(`url(#${side})`)}</g>
        <g transform="translate(0.8 1.2)">{shapes(`url(#${side})`)}</g>
        {shapes(`url(#${face})`)}
        {shapes("none", { stroke: "#fff", strokeOpacity: 0.45, strokeWidth: 0.8 })}
        {g.details.map((d, i) =>
          d.stroke ? (
            <path
              key={i}
              d={d.d}
              fill="none"
              stroke="#fff"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : (
            <path key={i} d={d.d} fill="#fff" fillOpacity="0.95" />
          ),
        )}
      </g>
    </svg>
  );
}
