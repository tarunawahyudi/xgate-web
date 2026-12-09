// Mengonversi foto sumber di assets/photos/*.jpg menjadi AVIF + WebP responsif
// di public/images/, lalu menulis src/content/images.generated.ts (dimensi untuk width/height).
// Jalankan: npm run images
import { mkdir, readdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const root = new URL("../", import.meta.url).pathname;
const srcDir = `${root}assets/photos/`;
const outDir = `${root}public/images/`;
// 2000 dan 2400 hanya dibuat bila foto sumbernya cukup besar (foto hero tampil ~62vw, perlu 2x di layar retina).
const widths = [480, 800, 1200, 1600, 2000, 2400];

await mkdir(outDir, { recursive: true });
const files = (await readdir(srcDir)).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort();
const manifest = {};

for (const file of files) {
  const name = file.replace(/\.[^.]+$/, "");
  const img = sharp(srcDir + file).rotate();
  const meta = await img.metadata();
  const ratio = meta.height / meta.width;
  const made = [];
  for (const w of widths) {
    if (w > meta.width) continue;
    const base = img.clone().resize({ width: w, withoutEnlargement: true });
    await base.clone().avif({ quality: 50, effort: 6 }).toFile(`${outDir}${name}-${w}.avif`);
    await base.clone().webp({ quality: 72, effort: 6 }).toFile(`${outDir}${name}-${w}.webp`);
    made.push(w);
  }
  manifest[name] = { width: made.at(-1), height: Math.round(made.at(-1) * ratio), widths: made };
  console.log(name, made.join(","));
}

await writeFile(
  `${root}src/content/images.generated.ts`,
  `// File ini dibuat oleh scripts/optimize-images.mjs. Jangan diedit manual.\nexport const images = ${JSON.stringify(manifest, null, 2)} as const;\n\nexport type ImageName = keyof typeof images;\n`,
);
