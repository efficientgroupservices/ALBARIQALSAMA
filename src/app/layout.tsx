import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/Blocks";
import { Consent } from "@/components/Consent";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { company } from "@/data/company";
import { businessSchema } from "@/lib/seo";
import { gaId, hasDomain, siteUrl } from "@/lib/site";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-latin-opsz-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: company.name,
  description: company.positioning,
  applicationName: company.name,
  formatDetection: { telephone: false },
  robots: hasDomain ? undefined : { index: false, follow: false },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = { themeColor: "#142b49" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-AE" className={inter.variable}>
      <body>
        <a href="#main" className="skip">
          Skip to main content
        </a>
        <JsonLd data={businessSchema()} />
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        {gaId && <Consent gaId={gaId} />}
      </body>
    </html>
  );
}
