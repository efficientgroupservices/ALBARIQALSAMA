import type { Metadata } from "next";
import { company } from "@/data/company";
import { pageUrl, siteUrl } from "./site";

export function pageMeta(title: string, description: string, path: string): Metadata {
  const full = `${title} | ${company.shortName}`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_AE",
      siteName: company.name,
      title: full,
      description,
      url: path,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: company.name }],
    },
    twitter: { card: "summary_large_image", title: full, description, images: ["/og.png"] },
  };
}

const businessId = `${siteUrl}/#business`;

/** Only verified details are included: empty values are left out entirely. */
export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": businessId,
    name: company.name,
    description: company.positioning,
    url: pageUrl("/"),
    logo: `${siteUrl}/icon-512.png`,
    image: `${siteUrl}/og.png`,
    address: {
      "@type": "PostalAddress",
      // The city and country are given separately below, so they are taken off the street line.
      ...(company.address
        ? { streetAddress: company.address.replace(`, ${company.location}`, "") }
        : {}),
      ...(company.poBox ? { postOfficeBoxNumber: company.poBox } : {}),
      addressLocality: company.city,
      addressCountry: "AE",
    },
    areaServed: { "@type": "City", name: "Dubai" },
    ...(company.phone ? { telephone: company.phone } : {}),
    ...(company.email ? { email: company.email } : {}),
    ...(company.openingHours
      ? {
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: company.openingHours.days,
            opens: company.openingHours.opens,
            closes: company.openingHours.closes,
          },
        }
      : {}),
    ...(company.social.length ? { sameAs: company.social.map((s) => s.url) } : {}),
  };
}

export function serviceSchema(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: pageUrl(path),
    areaServed: { "@type": "City", name: "Dubai" },
    provider: { "@id": businessId },
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: pageUrl(t.path),
    })),
  };
}
