import type { NextConfig } from "next";

/**
 * Two ways to build the same website:
 *   static (default)   plain files in /dist. The forms open WhatsApp.
 *   server             set SITE_MODE=server. The forms send email and accept a CV.
 */
const server = process.env.SITE_MODE === "server";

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
  list(
    "img-src 'self' data: https://images.unsplash.com",
    analytics && "https://www.googletagmanager.com https://*.google-analytics.com",
  ),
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

const shared: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  trailingSlash: true,
  env: { NEXT_PUBLIC_SITE_MODE: server ? "server" : "static" },
  // Photos are resized once by scripts/fetch-photos.mjs, so no image server is needed.
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [640, 960, 1280, 1920],
    imageSizes: [384],
  },
};

const config: NextConfig = server
  ? {
      ...shared,
      // Files ending in .server.ts (the form handlers) exist only in this mode.
      pageExtensions: ["tsx", "ts", "server.ts"],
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
    }
  : {
      ...shared,
      pageExtensions: ["tsx", "ts"],
      output: "export",
      // DigitalOcean looks for a folder called "dist" by itself.
      ...(dev ? {} : { distDir: "dist" }),
    };

export default config;
