// File ini dibuat oleh scripts/optimize-images.mjs. Jangan diedit manual.
export const images = {
  "doctor-tablet-mri": {
    width: 1200,
    height: 675,
    widths: [480, 800, 1200],
  },
  "engineer-monitors": {
    width: 1200,
    height: 900,
    widths: [480, 800, 1200],
  },
  "hallway-dark": {
    width: 1200,
    height: 900,
    widths: [480, 800, 1200],
  },
  "hospital-corridor": {
    width: 1200,
    height: 800,
    widths: [480, 800, 1200],
  },
  "laptop-stethoscope": {
    width: 1200,
    height: 800,
    widths: [480, 800, 1200],
  },
  "nurse-cathlab": {
    width: 1200,
    height: 900,
    widths: [480, 800, 1200],
  },
  "nurse-hijab": {
    width: 1200,
    height: 800,
    widths: [480, 800, 1200],
  },
  "server-rack": {
    width: 1200,
    height: 795,
    widths: [480, 800, 1200],
  },
} as const;

export type ImageName = keyof typeof images;
