// 1. Saves the stock photos listed in src/data/photos.json into /public/photos.
//    Existing files are never overwritten, so your own photos are safe.
// 2. Makes small WebP copies of every photo in /public/photos/web for fast loading.
// If a download fails the build carries on and that picture loads from Unsplash.
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

// Keep in step with deviceSizes and imageSizes in next.config.ts.
const WIDTHS = [384, 640, 960, 1280, 1920];

const root = path.resolve(import.meta.dirname, "..");
const folder = path.join(root, "public", "photos");
const web = path.join(folder, "web");
const list = JSON.parse(await readFile(path.join(root, "src/data/photos.json"), "utf8"));
await mkdir(web, { recursive: true });

const modified = (file) => stat(file).then((s) => s.mtimeMs, () => 0);

let saved = 0;
let failed = 0;
let resized = 0;

await Promise.all(
  Object.entries(list).map(async ([key, photo]) => {
    const file = path.join(folder, `${key}.jpg`);
    if (await modified(file)) return;
    try {
      const url = `https://images.unsplash.com/${photo.id}?w=${photo.width}&q=80&fm=jpg&fit=max`;
      const res = await fetch(url, { signal: AbortSignal.timeout(20_000) });
      const type = res.headers.get("content-type") ?? "";
      if (!res.ok || !type.startsWith("image/")) throw new Error(`HTTP ${res.status}`);
      await writeFile(file, Buffer.from(await res.arrayBuffer()));
      saved++;
    } catch (error) {
      failed++;
      console.warn(`[photos] ${key}: ${error.message}`);
    }
  }),
);

for (const key of Object.keys(list)) {
  const file = path.join(folder, `${key}.jpg`);
  const changed = await modified(file);
  if (!changed) continue;
  for (const width of WIDTHS) {
    const out = path.join(web, `${key}-${width}.webp`);
    if ((await modified(out)) > changed) continue;
    await sharp(file).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 74 }).toFile(out);
    resized++;
  }
}

console.log(`[photos] ${saved} downloaded, ${failed} failed, ${resized} web copies made`);
