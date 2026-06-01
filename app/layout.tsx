import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import StickyBookingBar from "@/components/layout/StickyBookingBar";

export const metadata: Metadata = {
  title: {
    default: "Roots Inn — Your Home in Kigali",
    template: "%s | Roots Inn Kigali",
  },
  description:
    "Comfortable rooms and apartments in Kigali, Rwanda. Complimentary breakfast, free WiFi, secure parking, and a rooftop restaurant with city views. From $30/night on KG 20 Ave.",
  keywords: [
    "hotel Kigali",
    "accommodation Kigali Rwanda",
    "Roots Inn Kigali",
    "KG 20 Ave Kigali",
    "serviced apartments Kigali",
    "guesthouse Kigali",
    "cheap hotel Kigali",
    "hotel with breakfast Kigali",
  ],
  openGraph: {
    title: "Roots Inn — Your Home in Kigali",
    description:
      "A small, well-run hotel on KG 20 Ave, Kigali. Rooms and apartments for short stays and long ones — with breakfast included every morning.",
    url: "https://rootsinnkigali.com",
    siteName: "Roots Inn",
    images: [
      {
        url: "https://rootsinnkigali.com/images/dining/top-view-dining.png",
        width: 1400,
        height: 933,
        alt: "Rooftop terrace restaurant at Roots Inn, Kigali",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Roots Inn — Your Home in Kigali",
    description: "Rooms and apartments in Kigali, Rwanda. From $30/night. Breakfast included.",
    images: ["https://rootsinnkigali.com/images/dining/top-view-dining.png"],
  },
  metadataBase: new URL("https://rootsinnkigali.com"),
  alternates: {
    canonical: "https://rootsinnkigali.com",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: "Roots Inn",
  description:
    "A well-run hotel and serviced apartments on KG 20 Ave, Kigali. Rooms from $30/night including complimentary breakfast and free WiFi.",
  url: "https://rootsinnkigali.com",
  telephone: "+250780967647",
  email: "rootsinnkigali@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "KG 20 Ave",
    addressLocality: "Kigali",
    addressCountry: "RW",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -1.9441,
    longitude: 30.1324,
  },
  priceRange: "$30–$55 per night",
  image: "https://rootsinnkigali.com/images/dining/top-view-dining.png",
  checkinTime: "14:00",
  checkoutTime: "12:00",
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Free WiFi",              value: true },
    { "@type": "LocationFeatureSpecification", name: "Complimentary Breakfast", value: true },
    { "@type": "LocationFeatureSpecification", name: "Free Parking",            value: true },
    { "@type": "LocationFeatureSpecification", name: "24-hour front desk",      value: true },
    { "@type": "LocationFeatureSpecification", name: "Restaurant",              value: true },
    { "@type": "LocationFeatureSpecification", name: "Airport Transfer",        value: true },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-nav">Skip to main content</a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <WhatsAppButton />
        <StickyBookingBar />
      </body>
    </html>
  );
}
