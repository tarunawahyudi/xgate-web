// File ini dibuat oleh scripts/optimize-images.mjs. Jangan diedit manual.
export const images = {
  "doctor-portrait": {
    width: 1600,
    height: 2400,
    widths: [480, 800, 1200, 1600],
  },
  "medical-centre": {
    width: 1600,
    height: 1073,
    widths: [480, 800, 1200, 1600],
  },
  "nurse-cathlab": {
    width: 1600,
    height: 1200,
    widths: [480, 800, 1200, 1600],
  },
  "server-rack": {
    width: 1600,
    height: 1060,
    widths: [480, 800, 1200, 1600],
  },
} as const;

export type ImageName = keyof typeof images;
