import type { Metadata } from "next";
import Image from "next/image";
import { rooms } from "@/lib/data";
import { WHATSAPP_URL } from "@/lib/constants";
import RoomDetail from "@/components/sections/rooms/RoomDetail";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Rooms & Apartments",
  description:
    "Four accommodation types at Roots Inn Kigali: Double Deluxe ($30), Double Twin ($35), One-Bedroom Apartment ($40), Two-Bedroom Apartment ($55). All include breakfast and WiFi.",
};

export default function RoomsPage() {
  return (
    <>
      {/* Page hero */}
      <div style={{
        position: "relative", height: "50vh", minHeight: "340px", maxHeight: "500px",
        overflow: "hidden", backgroundColor: "#2D1F14",
        marginTop: "4.5rem",
      }}>
        <Image src="/images/rooms/one-bedroom/bedroom.png"
          alt="Bedroom at Roots Inn Kigali — warm, well-furnished with African artwork"
          fill className="object-cover object-center" priority sizes="100vw" />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.28), rgba(0,0,0,0.68))" }} />
        <div style={{ position: "relative", zIndex: 10, height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 1.25rem" }}>
          <span className="eyebrow" style={{ color: "rgba(247,242,234,0.6)", marginBottom: "0.75rem" }}>Roots Inn, Kigali</span>
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2.5rem,6vw,4.5rem)", fontWeight: 600, color: "#F7F2EA", lineHeight: 1, marginBottom: "0.75rem" }}>
            Rooms & Apartments
          </h1>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: "1rem", color: "rgba(247,242,234,0.7)", maxWidth: "30rem" }}>
            From double rooms to full apartments — all with breakfast included.
          </p>
        </div>
      </div>

      {/* Sticky room nav */}
      <div style={{
        backgroundColor: "#F7F2EA",
        borderBottom: "1px solid rgba(28,25,23,0.08)",
        position: "sticky", top: "4.5rem", zIndex: 20,
        overflowX: "auto",
        scrollbarWidth: "none",
      }}>
        <div className="container-site" style={{ display: "flex" }}>
          {rooms.map((room) => (
            <a key={room.id} href={`#${room.id}`}
              style={{
                flexShrink: 0,
                fontFamily: "var(--font-sans)", fontSize: "0.65rem", fontWeight: 500,
                letterSpacing: "0.14em", textTransform: "uppercase", textDecoration: "none",
                color: "rgba(28,25,23,0.5)", padding: "1rem 1.25rem",
                whiteSpace: "nowrap", borderBottom: "2px solid transparent",
                transition: "color 0.2s ease",
                minHeight: "48px", display: "flex", alignItems: "center",
              }}>
              {room.name}
            </a>
          ))}
        </div>
      </div>

      {/* Room sections */}
      <div style={{ backgroundColor: "#F7F2EA" }}>
        {rooms.map((room, i) => (
          <RoomDetail key={room.id} room={room} reversed={i % 2 !== 0} />
        ))}
      </div>

      {/* Pricing note */}
      <div style={{ backgroundColor: "#EDE5D8" }} className="section-pad-sm">
        <div className="container-site">
          <ScrollReveal>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.82rem", color: "rgba(28,25,23,0.5)", lineHeight: 1.8, textAlign: "center", maxWidth: "42rem", margin: "0 auto" }}>
              All rates are per night. Complimentary breakfast and free WiFi are included in every room rate.
              Rates may vary during peak periods and public holidays. Contact us directly for group bookings,
              long-stay pricing, or availability on specific dates.
            </p>
          </ScrollReveal>
        </div>
      </div>

      {/* Bottom CTA */}
      <div style={{ backgroundColor: "#2D1F14" }} className="section-pad-sm">
        <div className="container-site">
          <ScrollReveal>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", alignItems: "flex-start" }}
              className="md:flex-row md:items-center md:justify-between">
              <div>
                <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.5rem,3vw,2rem)", fontWeight: 600, color: "#F7F2EA", marginBottom: "0.4rem" }}>
                  Not sure which room is right for you?
                </h2>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.875rem", color: "rgba(247,242,234,0.5)" }}>
                  Send us a message and we'll help you choose.
                </p>
              </div>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                className="btn-outline-light" style={{ flexShrink: 0, padding: "1rem 2.25rem", fontSize: "0.75rem" }}>
                Talk to Us
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </>
  );
}
