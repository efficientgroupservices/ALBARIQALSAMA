import type { MetadataRoute } from "next";
import { documents } from "@/data/company";
import { pages, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const all = documents.enabled ? [...pages, { path: "/company-documents", priority: 0.4 }] : pages;
  return all.map((p) => ({ url: siteUrl + (p.path === "/" ? "" : p.path), priority: p.priority }));
}
