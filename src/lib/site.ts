const configured = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");

/** True once the real domain is set. Until then search engines are told to stay out. */
export const hasDomain = Boolean(configured);
export const siteUrl = configured || "http://localhost:3000";

export const gaId = /^G-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GA_ID ?? "")
  ? process.env.NEXT_PUBLIC_GA_ID!
  : null;

export const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || null;

/** "static": the forms open WhatsApp. "server": they send email. See next.config.ts. */
export const emailForms = process.env.NEXT_PUBLIC_SITE_MODE === "server";

/** Full address of a page, with the closing slash the site uses. */
export const pageUrl = (path: string) => siteUrl + (path.endsWith("/") ? path : `${path}/`);

export const telHref = (n: string) => `tel:${n.replace(/[^\d+]/g, "")}`;
export const whatsappHref = (n: string, text?: string) =>
  `https://wa.me/${n.replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** Every public page, used by the sitemap. */
export const pages = [
  { path: "/", priority: 1 },
  { path: "/about", priority: 0.7 },
  { path: "/services", priority: 0.9 },
  { path: "/services/air-conditioning", priority: 0.9 },
  { path: "/services/plumbing", priority: 0.9 },
  { path: "/services/carpentry-building-works", priority: 0.9 },
  { path: "/services/workforce-solutions", priority: 0.9 },
  { path: "/industries", priority: 0.7 },
  { path: "/why-choose-us", priority: 0.6 },
  { path: "/contact", priority: 0.8 },
  { path: "/careers", priority: 0.5 },
  { path: "/privacy-policy", priority: 0.2 },
  { path: "/terms-and-conditions", priority: 0.2 },
  { path: "/cookie-policy", priority: 0.2 },
];
