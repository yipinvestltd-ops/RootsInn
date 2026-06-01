import type { Metadata } from "next";
import Image from "next/image";
import GalleryGrid from "@/components/sections/gallery/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse photos of Roots Inn — rooms, apartments, rooftop dining, and Kigali's best attractions. Located on KG 20 Ave, Kigali, Rwanda.",
};

export default function GalleryPage() {
  return (
    <>
      {/* Page hero */}
      <div style={{
        position: "relative", height: "45vh", minHeight: "300px", maxHeight: "440px",
        overflow: "hidden", backgroundColor: "#2D1F14",
        marginTop: "4.5rem",
      }}>
        <Image src="/images/hero/hero-1.png"
          alt="Roots Inn exterior at dusk — KG 20 Avenue, Kigali, Rwanda"
          fill className="object-cover object-center" priority sizes="100vw" />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.18), rgba(0,0,0,0.65))" }} />
        <div style={{ position: "relative", zIndex: 10, height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 1.25rem" }}>
          <span className="eyebrow" style={{ color: "rgba(247,242,234,0.6)", marginBottom: "0.75rem" }}>Roots Inn, Kigali</span>
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2.5rem,6vw,4.5rem)", fontWeight: 600, color: "#F7F2EA", lineHeight: 1, marginBottom: "0.75rem" }}>
            Gallery
          </h1>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: "1rem", color: "rgba(247,242,234,0.7)", maxWidth: "24rem" }}>
            The rooms, the dining, the city. See what's waiting for you.
          </p>
        </div>
      </div>

      {/* Gallery */}
      <section style={{ backgroundColor: "#F7F2EA" }} className="section-pad">
        <div className="container-site">
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}
