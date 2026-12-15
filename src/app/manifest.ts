import type { MetadataRoute } from "next";
import { company } from "@/data/company";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: company.name,
    short_name: company.shortName,
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#142b49",
    icons: [{ src: "/icon-512.png", sizes: "512x512", type: "image/png" }],
  };
}
