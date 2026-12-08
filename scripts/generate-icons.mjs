// Menurunkan semua ikon dari brand/logo-mark*.svg (SPEC 9.1).
// Jalankan: npm run icons
import { copyFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const root = new URL("../", import.meta.url);
const p = (rel) => new URL(rel, root).pathname;

const mark = p("brand/logo-mark.svg");
const maskable = p("brand/logo-mark-maskable.svg");

async function png(src, size, out) {
  await sharp(src, { density: 1200 }).resize(size, size).png({ compressionLevel: 9 }).toFile(p(out));
}

// ICO berisi PNG (didukung semua browser modern).
async function ico(src, sizes, out) {
  const imgs = await Promise.all(sizes.map((s) => sharp(src, { density: 1200 }).resize(s, s).png().toBuffer()));
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(imgs.length, 4);
  const dir = Buffer.alloc(16 * imgs.length);
  let offset = 6 + dir.length;
  imgs.forEach((buf, i) => {
    const s = sizes[i];
    const o = i * 16;
    dir.writeUInt8(s >= 256 ? 0 : s, o);
    dir.writeUInt8(s >= 256 ? 0 : s, o + 1);
    dir.writeUInt8(0, o + 2);
    dir.writeUInt8(0, o + 3);
    dir.writeUInt16LE(1, o + 4);
    dir.writeUInt16LE(32, o + 6);
    dir.writeUInt32LE(buf.length, o + 8);
    dir.writeUInt32LE(offset, o + 12);
    offset += buf.length;
  });
  await writeFile(p(out), Buffer.concat([header, dir, ...imgs]));
}

await copyFile(mark, p("src/app/icon.svg"));
await ico(mark, [16, 32, 48], "src/app/favicon.ico");
await png(maskable, 180, "src/app/apple-icon.png");
await png(mark, 192, "public/icons/icon-192.png");
await png(mark, 512, "public/icons/icon-512.png");
await png(maskable, 512, "public/icons/icon-maskable-512.png");
await copyFile(p("brand/logo-mark-white.svg"), p("public/icons/logo-mark-white.svg"));
await copyFile(mark, p("public/icons/logo-mark.svg"));
console.log("Ikon dibuat.");
