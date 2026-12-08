// Server statis kecil untuk folder out/, meniru deploy di basePath (mis. /simpul).
// Dipakai Playwright dan Lighthouse CI. Usage: node scripts/serve-static.mjs [port]
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";

const port = Number(process.argv[2] ?? 4173);
const basePath = process.env.BASE_PATH ?? "/simpul";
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
  res.writeHead(200, {
    "content-type": types[ext] ?? "application/octet-stream",
    "cache-control": immutable ? "public, max-age=31536000, immutable" : "no-cache",
  });
  createReadStream(file).pipe(res);
}).listen(port, () => console.log(`Serving out/ at http://localhost:${port}${basePath}/`));
