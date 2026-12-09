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
