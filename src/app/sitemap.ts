import type { MetadataRoute } from "next";
import { documents } from "@/data/company";
import { pages, pageUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const all = documents.enabled ? [...pages, { path: "/company-documents", priority: 0.4 }] : pages;
  return all.map((p) => ({ url: pageUrl(p.path), priority: p.priority }));
}
