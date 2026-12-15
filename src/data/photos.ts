import list from "./photos.json";

export type PhotoKey = keyof typeof list;

/**
 * Stock photography under the Unsplash License (free for commercial use).
 * `npm run photos` saves a copy of each file into /public/photos.
 * To use your own picture, save it as /public/photos/<key>.jpg.
 */
export const photos = list as Record<
  PhotoKey,
  { id: string; width: number; height: number; focus?: string; credit: string; page: string }
>;
