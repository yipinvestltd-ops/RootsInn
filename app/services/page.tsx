import type { Metadata } from "next";
import Image from "next/image";
import { services } from "@/lib/data";
import { WHATSAPP_URL } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Everything included at Roots Inn: complimentary breakfast, free WiFi, secure parking, daily housekeeping, airport transfer, and 24/7 support in Kigali, Rwanda.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Page hero */}
      <div style={{
        position: "relative", height: "50vh", minHeight: "340px", maxHeight: "480px",
        overflow: "hidden", backgroundColor: "#2D1F14",
        marginTop: "4.5rem",
      }}>
        <Image src="/images/dining/top-view-dining.png"
          alt="Rooftop terrace restaurant at Roots Inn overlooking Kigali at dusk"
          fill className="object-cover object-center" priority sizes="100vw" />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.25), rgba(0,0,0,0.72))" }} />
        <div style={{ position: "relative", zIndex: 10, height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 1.25rem" }}>
          <span className="eyebrow" style={{ color: "rgba(247,242,234,0.6)", marginBottom: "0.75rem" }}>At Roots Inn</span>
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2.5rem,6vw,4.5rem)", fontWeight: 600, color: "#F7F2EA", lineHeight: 1, marginBottom: "0.75rem" }}>
            Our Services
          </h1>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: "1rem", color: "rgba(247,242,234,0.7)", maxWidth: "24rem" }}>
            Everything you need. Nothing you have to ask twice for.
          </p>
        </div>
      </div>

      {/* Services — alternating */}
      {services.map((service, i) => {
        const reversed = i % 2 !== 0;
        return (
          <section key={service.id} id={service.id}
            style={{
              backgroundColor: reversed ? "#EDE5D8" : "#F7F2EA",
              borderBottom: "1px solid rgba(28,25,23,0.07)",
            }}
            className="section-pad">
            <div className="container-site">
              <div style={{ display: "grid", gap: "2.5rem", alignItems: "center" }}
                className={`md:grid-cols-2 md:gap-16 ${reversed ? "md:grid-flow-dense" : ""}`}>

                {/* Image */}
                <ScrollReveal className={reversed ? "md:col-start-2" : ""}>
                  <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden" }}>
                    <Image src={service.image} alt={`${service.name} at Roots Inn`}
                      fill className="object-cover"
                      sizes="(max-width:768px) 100vw, 50vw" />
                  </div>
                </ScrollReveal>

                {/* Text */}
                <ScrollReveal delay={100} className={reversed ? "md:col-start-1 md:row-start-1" : ""}>
                  <div style={{ fontSize: "2rem", marginBottom: "1.25rem" }}>{service.icon}</div>
                  <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.625rem,2.5vw,2.25rem)", fontWeight: 600, color: "#1C1917", lineHeight: 1.2, marginBottom: "1rem" }}>
                    {service.name}
                  </h2>
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.9rem", color: "rgba(28,25,23,0.62)", lineHeight: 1.8, marginBottom: "2rem" }}>
                    {service.description}
                  </p>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                    className="btn-primary" style={{ padding: "0.9rem 1.75rem", fontSize: "0.72rem" }}>
                    Book Now
                  </a>
                </ScrollReveal>
              </div>
            </div>
          </section>
        );
      })}

      {/* Closing CTA */}
      <section style={{ backgroundColor: "#2D1F14" }} className="section-pad-sm">
        <div className="container-site">
          <ScrollReveal>
            <div style={{ textAlign: "center", maxWidth: "32rem", margin: "0 auto" }}>
              <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.875rem,4vw,3rem)", fontWeight: 600, color: "#F7F2EA", marginBottom: "0.75rem" }}>
                Everything in one place.
              </h2>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.875rem", color: "rgba(247,242,234,0.5)", marginBottom: "2rem" }}>
                Breakfast. WiFi. Parking. Support. All included.
              </p>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                className="btn-outline-light" style={{ padding: "1rem 2.5rem", fontSize: "0.75rem" }}>
                Book Your Stay
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
