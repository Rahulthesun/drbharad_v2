import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

// Production-Ready SEO Metadata
export const metadata: Metadata = {
  title: {
    default: "Dr Bharad's Smileywood - Expert Dental Care in Chennai",
    template: "%s | Dr Bharad's Smileywood",
  },
  description: "Experience expert dental care at Dr Bharad's Smileywood in Chennai. Offering root canal therapy, dental implants, pediatric dentistry, and advanced treatments with 6+ years of experience. Book your appointment today!",
  
  // Keywords for SEO
  keywords: [
    "dental clinic Chennai",
    "Dr Bharad dentist",
    "dental implants Chennai",
    "root canal therapy",
    "pediatric dentist Chennai",
    "orthodontist Chennai",
    "Nolambur dental clinic",
    "painless dental treatment",
    "teeth whitening Chennai",
    "dental care Mogappair",
    "best dentist Chennai",
    "Smileywood dental clinic"
  ],
  
  // Authors
  authors: [{ name: "Dr. P R Bharadwaj" }],
  
  // Creator
  creator: "Dr Bharad's Smileywood",
  
  // Publisher
  publisher: "Dr Bharad's Smileywood",
  
  // Robots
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
  
  // Open Graph (for Facebook, LinkedIn, etc.)
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.smileywood.in/",
    siteName: "Dr Bharad's Smileywood",
    title: "Dr Bharad's Smileywood - Expert Dental Care in Chennai",
    description: "Premier dental clinic in Chennai offering comprehensive dental care, implants, and pediatric dentistry. Expert care with modern technology and 6+ years of experience.",
    images: [
      {
        url: "https://www.smileywood.in/assests/thumbnail.png",
        width: 1200,
        height: 630,
        alt: "Dr Bharad's Smileywood Dental Clinic",
      },
    ],
  },
  
  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Dr Bharad's Smileywood - Expert Dental Care in Chennai",
    description: "Premier dental clinic offering comprehensive dental care, implants, and pediatric dentistry in Chennai.",
  images: ["https://www.smileywood.in/assests/thumbnail.png"],
    creator: "@drbaradssmileywood",
  },
  
  // Verification
  verification: {
    google: "your-google-verification-code",
  },
  
  // Alternate languages
  alternates: {
    canonical: " https://www.smileywood.in/",
    languages: {
      "en-IN": " https://www.smileywood.in/",
    },
  },
  
  // Category
  category: "Healthcare",
  
  // Other metadata
  metadataBase: new URL(" https://www.smileywood.in/"),
  
  // App-specific
  applicationName: "Dr Bharad's Smileywood",
  
  // Icons and Favicon
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
  },
  
  // Manifest for PWA
  manifest: "/manifest.json",
  
  // Additional meta tags
  other: {
    "theme-color": "#f06e40",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
    "format-detection": "telephone=yes",
    "mobile-web-app-capable": "yes",
    "geo.region": "IN-TN",
    "geo.placename": "Chennai",
    "geo.position": "13.0827;80.2707",
    "ICBM": "13.0827, 80.2707",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "name": "Dr Bharad's Smileywood",
    "image": "https://www.drbaradssmileywood.com/assests/logo.jpeg",
    "description": "Expert dental care offering root canal therapy, dental implants, pediatric dentistry, and orthodontics in Chennai.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "MIG 156, Vellalar Street, Nolambur",
      "addressLocality": "Chennai",
      "addressRegion": "Tamil Nadu",
      "postalCode": "600037",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "13.0827",
      "longitude": "80.2707"
    },
    "url": "https://www.drbaradssmileywood.com",
    "telephone": "+917010040729",
    "email": "smileywood22@gmail.com",
    "priceRange": "₹₹",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday"
        ],
        "opens": "09:30",
        "closes": "20:00"
      }
    ],
    "sameAs": [
      "https://www.instagram.com/dr_bharads_smileywood/",
      "https://wa.me/917010040729"
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5",
      "reviewCount": "100"
    }
  };

  return (
    <html lang="en">
      <body className={`${manrope.variable} font-manrope antialiased`}>
        {children}

        {/* Google Tag (replace G-XXXXXXX with your actual Measurement ID) */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=G-8ZJSGW4VMJ`}
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);} 
gtag('js', new Date());
gtag('config', 'G-8ZJSGW4VMJ', { page_path: window.location.pathname });`}
        </Script>

        <Script
          id="schema-org"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schemaData)
          }}
        />
      </body>
    </html>
  );
}