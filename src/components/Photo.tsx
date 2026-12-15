import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { photos, type PhotoKey } from "@/data/photos";

type Props = { name: PhotoKey; alt: string; sizes: string; priority?: boolean; className?: string };

/** Uses the saved photo when it exists, otherwise the original on Unsplash. See lib/image-loader.ts. */
export function Photo({ name, alt, sizes, priority, className }: Props) {
  const photo = photos[name];
  const local = existsSync(path.join(process.cwd(), "public", "photos", `${name}.jpg`));
  return (
    <div className={className ? `photo ${className}` : "photo"}>
      <Image
        src={local ? `/photos/${name}.jpg` : `https://images.unsplash.com/${photo.id}?w=${photo.width}&q=80&fm=jpg&fit=max`}
        alt={alt}
        fill
        sizes={sizes}
        preload={priority}
        style={{ objectFit: "cover", objectPosition: photo.focus ?? "50% 50%" }}
      />
    </div>
  );
}
