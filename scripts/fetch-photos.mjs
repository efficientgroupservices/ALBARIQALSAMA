// Saves the stock photos listed in src/data/photos.json into /public/photos.
// Existing files are never overwritten, so your own photos are safe.
// If a download fails the build carries on and that picture loads from Unsplash.
import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const folder = path.join(root, "public", "photos");
const list = JSON.parse(await readFile(path.join(root, "src/data/photos.json"), "utf8"));
await mkdir(folder, { recursive: true });

let saved = 0;
let failed = 0;

await Promise.all(
  Object.entries(list).map(async ([key, photo]) => {
    const file = path.join(folder, `${key}.jpg`);
    try {
      await access(file);
      return;
    } catch {
      // Not downloaded yet.
    }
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

console.log(`[photos] ${saved} saved, ${failed} failed, ${Object.keys(list).length} in the list`);
