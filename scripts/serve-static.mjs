// Server statis kecil untuk folder out/, meniru deploy produksi. Isi BASE_PATH jika build memakai subpath.
// Dipakai Playwright dan Lighthouse CI. Usage: node scripts/serve-static.mjs [port]
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { createGzip } from "node:zlib";

const port = Number(process.argv[2] ?? 4173);
const basePath = process.env.BASE_PATH ?? "";
const root = new URL("../out", import.meta.url).pathname;
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".avif": "image/avif",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
};

async function resolve(path) {
  const file = normalize(join(root, path));
  if (!file.startsWith(root)) return null;
  try {
    const s = await stat(file);
    if (s.isDirectory()) return resolve(join(path, "index.html"));
    return file;
  } catch {
    return null;
  }
}

createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", "http://x");
  let path = decodeURIComponent(url.pathname);
  if (basePath && path === "/robots.txt") path = `${basePath}/robots.txt`; // sama dengan rewrite di vercel.ts
  if (basePath && !path.startsWith(basePath)) {
    res.writeHead(302, { location: `${basePath}/` }).end();
    return;
  }
  path = path.slice(basePath.length) || "/";
  const file = await resolve(path);
  if (!file) {
    const nf = await resolve("/404.html");
    res.writeHead(404, { "content-type": types[".html"] });
    if (nf) createReadStream(nf).pipe(res);
    else res.end("Not found");
    return;
  }
  const ext = extname(file);
  const immutable = path.includes("/_next/static/");
  // Kompres teks seperti CDN Vercel agar audit Lighthouse lokal representatif.
  const gzip =
    [".html", ".js", ".css", ".txt", ".xml", ".json", ".svg", ".webmanifest"].includes(ext) &&
    /\bgzip\b/.test(req.headers["accept-encoding"] ?? "");
  res.writeHead(200, {
    "content-type": types[ext] ?? (file.endsWith("opengraph-image") ? "image/png" : "application/octet-stream"),
    "cache-control": immutable ? "public, max-age=31536000, immutable" : "no-cache",
    ...(gzip ? { "content-encoding": "gzip", vary: "accept-encoding" } : {}),
  });
  const stream = createReadStream(file);
  (gzip ? stream.pipe(createGzip()) : stream).pipe(res);
}).listen(port, () => console.log(`Serving out/ at http://localhost:${port}${basePath}/`));
