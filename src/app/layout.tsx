import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import { SiteEffects } from "@/components/effects/SiteEffects";
import { organizationJsonLd, siteConfig } from "@/lib/seo";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#030014",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Zeppy Rides | Safe Bike Taxi for Women — Coming Soon",
    template: "%s | Zeppy Rides",
  },
  description: siteConfig.description,
  keywords: [
    "Zeppy Rides",
    "women bike taxi",
    "female captains",
    "safe rides for women",
    "India mobility startup",
    "women-led startup",
  ],
  authors: [{ name: "Zeppy Rides" }],
  creator: "Zeppy Rides",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "Zeppy Rides | Safe Bike Taxi for Women",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Zeppy Rides | Safe Bike Taxi for Women",
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: siteConfig.url },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="min-h-screen antialiased font-[family-name:var(--font-inter)] text-white bg-[#030014]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd()),
          }}
        />
        <SiteEffects />
        <div className="relative z-[2]">{children}</div>
      </body>
    </html>
  );
}
