import type { MetadataRoute } from "next";
import { hasDomain, siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (!hasDomain) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
