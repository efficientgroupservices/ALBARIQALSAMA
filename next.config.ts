import type { NextConfig } from "next";

const analytics = Boolean(process.env.NEXT_PUBLIC_GA_ID);
const turnstile = Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);
const dev = process.env.NODE_ENV === "development";
const list = (...parts: (string | false)[]) => parts.filter(Boolean).join(" ");

const csp = [
  "default-src 'self'",
  list(
    "script-src 'self' 'unsafe-inline'",
    dev && "'unsafe-eval'",
    analytics && "https://www.googletagmanager.com",
    turnstile && "https://challenges.cloudflare.com",
  ),
  "style-src 'self' 'unsafe-inline'",
  list("img-src 'self' data:", analytics && "https://www.googletagmanager.com https://*.google-analytics.com"),
  "font-src 'self'",
  list(
    "connect-src 'self'",
    analytics && "https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com",
  ),
  list("frame-src https://www.google.com", turnstile && "https://challenges.cloudflare.com"),
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const config: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          ...(dev ? [] : [{ key: "Strict-Transport-Security", value: "max-age=31536000" }]),
        ],
      },
    ];
  },
};

export default config;
