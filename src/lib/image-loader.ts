/** Points each picture at the right size made by scripts/fetch-photos.mjs. */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (src.startsWith("/photos/")) {
    return src.replace(/^\/photos\/(.+)\.jpg$/, `/photos/web/$1-${width}.webp`);
  }
  // Used only when a photo could not be saved during the build.
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  return url.toString();
}
