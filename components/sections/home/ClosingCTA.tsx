import Image from "next/image";
import { WHATSAPP_URL } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function ClosingCTA() {
  return (
    <section style={{ position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0 }}>
        <Image src="/images/hero/hero-3.png" alt="Roots Inn — Kigali at night" fill
          className="object-cover object-center" sizes="100vw" />
        <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(45,31,20,0.88)" }} />
      </div>

      <div style={{ position: "relative", zIndex: 10 }} className="section-pad">
        <div className="container-site">
          <ScrollReveal>
            <div style={{ textAlign: "center", maxWidth: "40rem", margin: "0 auto" }}>
              <span className="eyebrow" style={{ color: "rgba(247,242,234,0.4)", marginBottom: "1rem" }}>Ready?</span>
              <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2.25rem,5vw,3.75rem)", fontWeight: 600, color: "#F7F2EA", lineHeight: 1.05, marginTop: "0.5rem", marginBottom: "1rem" }}>
                Ready to book your stay?
              </h2>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.9rem", color: "rgba(247,242,234,0.55)", marginBottom: "2.5rem", lineHeight: 1.7 }}>
                Rooms available. Breakfast included. No booking fees.
              </p>

              {/* Horizontal rule */}
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2.5rem", opacity: 0.2 }}>
                <div style={{ flex: 1, height: "1px", backgroundColor: "#F7F2EA" }} />
                <div style={{ width: "4px", height: "4px", borderRadius: "9999px", backgroundColor: "#F7F2EA" }} />
                <div style={{ flex: 1, height: "1px", backgroundColor: "#F7F2EA" }} />
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", alignItems: "center" }}
                className="sm:flex-row sm:justify-center sm:gap-4">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                  className="btn-primary" style={{ padding: "1.1rem 2.25rem", fontSize: "0.78rem", minWidth: "200px" }}>
                  Check Availability
                </a>
                <a href="/rooms" className="btn-outline-light"
                  style={{ padding: "1.1rem 2.25rem", fontSize: "0.78rem", minWidth: "200px" }}>
                  View All Rooms
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
