import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import { siteConfig } from "../config/content";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${siteConfig.name} - Coming Soon`,
  description: siteConfig.copy.headline,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    title: `${siteConfig.name} - Coming Soon`,
    description: siteConfig.copy.headline,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={outfit.variable} style={{
      "--color-primary": siteConfig.theme.primary,
      "--color-accent": siteConfig.theme.accent,
      "--color-background": siteConfig.theme.background,
      "--color-text": siteConfig.theme.text,
      "--color-secondary-text": siteConfig.theme.secondaryText,
    } as React.CSSProperties}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
