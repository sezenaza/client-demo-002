import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-archivo",
  weight: ["500", "600", "700", "800"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.canadasroofing.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Canada Standard Roofing | Roofing Contractors in Scarborough & the GTA",
    template: "%s | Canada Standard Roofing",
  },
  description:
    "Canada Standard Roofing provides residential and commercial roofing in Scarborough, Toronto and the GTA — roof repair, replacement, flat, metal, cedar roofing and eavestroughs. Call +1 647-572-4212 for a free quote.",
  keywords: [
    "roofing Scarborough",
    "roof repair Toronto",
    "roof replacement GTA",
    "flat roofing Scarborough",
    "cedar roofing Toronto",
    "eavestrough installation",
    "Canada Standard Roofing",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "/",
    siteName: site.name,
    title:
      "Canada Standard Roofing | Roofing Contractors in Scarborough & the GTA",
    description:
      "Reliable roofing. Quality that protects. Residential and commercial roofing, repairs and replacements across Scarborough, Toronto and the GTA.",
    images: [
      {
        url: "/images/hero-roof.jpg",
        width: 1392,
        height: 752,
        alt: "Newly installed architectural shingle roof on a Toronto-area home",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Canada Standard Roofing | Roofing Contractors in Scarborough & the GTA",
    description:
      "Residential and commercial roofing, repairs and replacements across Scarborough, Toronto and the GTA.",
    images: ["/images/hero-roof.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "Roofing contractor",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    name: site.name,
    url: siteUrl,
    telephone: site.phone.display,
    email: site.email,
    image: `${siteUrl}/images/hero-roof.jpg`,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postal,
      addressCountry: "CA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    areaServed: [
      { "@type": "City", name: "Scarborough" },
      { "@type": "City", name: "Toronto" },
      { "@type": "AdministrativeArea", name: "Greater Toronto Area" },
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "06:00",
      closes: "22:00",
    },
    hasMap: site.maps.listing,
  };

  return (
    <html lang="en-CA" className={`${inter.variable} ${archivo.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
