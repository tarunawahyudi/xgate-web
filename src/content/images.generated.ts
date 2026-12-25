// File ini dibuat oleh scripts/optimize-images.mjs. Jangan diedit manual.
export const images = {
  "doctor-portrait": {
    "width": 1600,
    "height": 2400,
    "widths": [
      480,
      800,
      1200,
      1600
    ]
  },
  "hospital-building": {
    "width": 2400,
    "height": 1350,
    "widths": [
      480,
      800,
      1200,
      1600,
      2000,
      2400
    ]
  },
  "nurse-cathlab": {
    "width": 2000,
    "height": 1500,
    "widths": [
      480,
      800,
      1200,
      1600,
      2000
    ]
  },
  "problem-incomplete": {
    "width": 1600,
    "height": 1067,
    "widths": [
      480,
      800,
      1200,
      1600
    ]
  },
  "problem-retype": {
    "width": 1600,
    "height": 900,
    "widths": [
      480,
      800,
      1200,
      1600
    ]
  },
  "problem-unknown": {
    "width": 1600,
    "height": 1067,
    "widths": [
      480,
      800,
      1200,
      1600
    ]
  },
  "problem-vendor": {
    "width": 1600,
    "height": 900,
    "widths": [
      480,
      800,
      1200,
      1600
    ]
  },
  "server-rack": {
    "width": 2000,
    "height": 1325,
    "widths": [
      480,
      800,
      1200,
      1600,
      2000
    ]
  }
} as const;

export type ImageName = keyof typeof images;
