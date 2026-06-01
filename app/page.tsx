import type { Metadata } from "next";
import Hero from "@/components/sections/home/Hero";
import Welcome from "@/components/sections/home/Welcome";
import AccommodationsPreview from "@/components/sections/home/AccommodationsPreview";
import TrustStrip from "@/components/sections/home/TrustStrip";
import RestaurantFeature from "@/components/sections/home/RestaurantFeature";
import AttractionsGrid from "@/components/sections/home/AttractionsGrid";
import Reviews from "@/components/sections/home/Reviews";
import FAQPreview from "@/components/sections/home/FAQPreview";
import ClosingCTA from "@/components/sections/home/ClosingCTA";

export const metadata: Metadata = {
  title: "Roots Inn — Your Home in Kigali",
  description:
    "Comfortable rooms and apartments in Kigali, Rwanda. Complimentary breakfast, free WiFi, secure parking, and a rooftop restaurant with city views. From $30/night on KG 20 Ave.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Welcome />
      <AccommodationsPreview />
      <TrustStrip />
      <RestaurantFeature />
      <AttractionsGrid />
      <Reviews />
      <FAQPreview />
      <ClosingCTA />
    </>
  );
}
