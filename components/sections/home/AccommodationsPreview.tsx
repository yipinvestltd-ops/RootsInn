import Image from "next/image";
import Link from "next/link";
import { rooms } from "@/lib/data";
import { WHATSAPP_URL } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function AccommodationsPreview() {
  return (
    <section style={{ backgroundColor: "#EDE5D8" }} className="section-pad">
      <div className="container-site">
        <ScrollReveal>
          <div style={{ marginBottom: "3rem" }}>
            <span className="eyebrow" style={{ marginBottom: "0.5rem" }}>Where You'll Stay</span>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 600, color: "#1C1917", lineHeight: 1.1, marginTop: "0.375rem", marginBottom: "0.75rem" }}>
              Rooms & Apartments
            </h2>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.9rem", color: "rgba(28,25,23,0.55)", maxWidth: "36rem" }}>
              Four accommodation types. Every one kept clean, comfortable, and ready for you.
            </p>
          </div>
        </ScrollReveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(1, 1fr)", gap: "1.25rem" }}
          className="sm:grid-cols-2 lg:grid-cols-4">
          {rooms.map((room, i) => (
            <ScrollReveal key={room.id} delay={i * 70}>
              <div style={{
                backgroundColor: "#F7F2EA",
                display: "flex", flexDirection: "column",
                overflow: "hidden",
                height: "100%",
              }}>
                {/* Image */}
                <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden", flexShrink: 0 }}>
                  <Image src={room.images[0]}
                    alt={`${room.name} at Roots Inn, Kigali`}
                    fill className="object-cover"
                    style={{ transition: "transform 0.5s ease" }}
                    sizes="(max-width:640px) 100vw,(max-width:1024px) 50vw,25vw" />
                  {room.badge && (
                    <span style={{
                      position: "absolute", top: "0.75rem", left: "0.75rem",
                      backgroundColor: "#7C2D2D", color: "#F7F2EA",
                      fontFamily: "var(--font-sans)", fontSize: "0.6rem", fontWeight: 600,
                      letterSpacing: "0.12em", textTransform: "uppercase",
                      padding: "0.3rem 0.65rem",
                    }}>{room.badge}</span>
                  )}
                </div>

                {/* Details */}
                <div style={{ padding: "1.25rem", display: "flex", flexDirection: "column", flex: 1 }}>
                  <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.1rem", fontWeight: 600, color: "#1C1917", lineHeight: 1.2, marginBottom: "0.25rem" }}>
                    {room.name}
                  </h3>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "0.35rem", marginBottom: "0.75rem" }}>
                    <span style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem", fontWeight: 600, color: "#7C2D2D" }}>
                      ${room.price}
                    </span>
                    <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.75rem", color: "rgba(28,25,23,0.45)" }}>/ night</span>
                  </div>
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.82rem", color: "rgba(28,25,23,0.55)", lineHeight: 1.6, flex: 1, marginBottom: "1.25rem" }}>
                    {room.tagline}
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginTop: "auto" }}>
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                      className="btn-primary" style={{ padding: "0.75rem 1rem", fontSize: "0.68rem" }}>
                      Book Now
                    </a>
                    <Link href={`/rooms#${room.id}`}
                      style={{ textAlign: "center", fontFamily: "var(--font-sans)", fontSize: "0.72rem", color: "rgba(28,25,23,0.4)", textDecoration: "underline", textUnderlineOffset: "3px", padding: "0.25rem 0" }}>
                      View details
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={200}>
          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <Link href="/rooms" className="btn-outline">See Full Room Details</Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
