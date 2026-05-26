import type { Metadata, Viewport } from "next";
import { MobileStickyCta } from "@/components/mobile-sticky-cta";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { schemaServices, seoKeywords, site } from "@/lib/site-data";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: {
    default: "Technonext Technologies | Enterprise Logistics Technology",
    template: "%s | Technonext Technologies"
  },
  description:
    "Technonext builds scalable freight, supply chain, AI, and custom software platforms for enterprise logistics, commerce, aviation, and operations teams.",
  keywords: seoKeywords,
  alternates: {
    canonical: site.siteUrl
  },
  openGraph: {
    title: "Technonext Technologies | Enterprise Logistics Technology",
    description: "Premium logistics-tech, freight technology, AI, and enterprise software development.",
    url: site.siteUrl,
    siteName: site.name,
    images: [
      {
        url: site.logo,
        width: 1200,
        height: 630,
        alt: "Technonext Technologies logo"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Technonext Technologies",
    description: "Enterprise logistics technology for faster, smarter operations."
  }
};

export const viewport: Viewport = {
  themeColor: "#072B5F",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    name: site.name,
    legalName: site.legalName,
    url: site.siteUrl,
    telephone: site.phone,
    email: site.email,
    logo: `${site.siteUrl}${site.logo}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address,
      addressLocality: "Dhaka",
      addressCountry: "BD"
    },
    areaServed: ["Bangladesh", "Asia", "Global"],
    serviceType: schemaServices
  };

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <MobileStickyCta />
      </body>
    </html>
  );
}
