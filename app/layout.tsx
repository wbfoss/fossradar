import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://fossradar.dev'),
  title: {
    default: "FOSSRadar.dev - India's Open Source Directory",
    template: "%s | FOSSRadar.dev"
  },
  description: "Discover and explore open source projects from India. FOSSRadar.dev is a comprehensive directory celebrating FOSS projects through their founders, creators, contributors, and community impact.",
  keywords: [
    "open source",
    "foss",
    "india",
    "indian developers",
    "open source projects",
    "github",
    "directory",
    "fossradar",
    "programming",
    "software development",
    "indian tech",
    "developer community",
    "kolkata",
    "bangalore",
    "mumbai",
    "delhi",
    "hyderabad"
  ],
  authors: [{ name: "FOSSRadar.dev", url: "https://fossradar.dev" }],
  creator: "wbfoss",
  publisher: "wbfoss",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://fossradar.dev",
    siteName: "FOSSRadar.dev",
    title: "FOSSRadar.dev - India's Open Source Directory",
    description: "Discover and explore open source projects from India. A comprehensive directory celebrating FOSS projects from Indian founders, creators, and contributors.",
    images: [
      {
        url: "https://fossradar.dev/api/og",
        width: 1200,
        height: 630,
        alt: "FOSSRadar.dev - India's Open Source Directory",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FOSSRadar.dev - India's Open Source Directory",
    description: "Discover and explore open source projects from India",
    creator: "@wbfoss",
    images: ["https://fossradar.dev/api/og"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://fossradar.dev",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "FOSSRadar.dev",
    "url": "https://fossradar.dev",
    "logo": "https://fossradar.dev/logos/fossradar/logo.png",
    "description": "India's comprehensive directory for discovering and exploring open source projects from Indian founders, creators, and contributors.",
    "foundingDate": "2025",
    "foundingLocation": {
      "@type": "Country",
      "name": "India"
    },
    "sameAs": [
      "https://github.com/wbfoss/fossradar",
      "https://twitter.com/wbfoss"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "Support",
      "url": "https://github.com/wbfoss/fossradar/issues"
    }
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "FOSSRadar.dev",
    "url": "https://fossradar.dev",
    "description": "Discover and explore open source projects from India",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://fossradar.dev/?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    },
    "publisher": {
      "@type": "Organization",
      "name": "wbfoss",
      "url": "https://wbfoss.org"
    }
  };

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className={`${inter.variable} antialiased font-sans bg-gray-950 text-gray-100`}>
        {children}
        <Analytics />
        <SpeedInsights />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
