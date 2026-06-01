"use client";
import { useState } from "react";
import Image from "next/image";
import { buildWhatsAppUrl, WHATSAPP_URL } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface Room {
  id: string; name: string; price: number; tagline: string;
  description: string; longStayNote: string | null;
  images: string[]; amenities: string[]; badge: string | null; family: boolean;
}

export default function RoomDetail({ room, reversed = false }: { room: Room; reversed?: boolean }) {
  const [activeImg, setActiveImg] = useState(0);
  const bookMsg = `Hello Roots Inn, I'd like to book the ${room.name} ($${room.price}/night). Please confirm availability.`;

  return (
    <section id={room.id}
      style={{ borderBottom: "1px solid rgba(28,25,23,0.07)" }}
      className="section-pad last:border-0">
      <div className="container-site">
        <div style={{ display: "grid", gap: "2.5rem" }}
          className={`lg:grid-cols-2 lg:gap-16 ${reversed ? "lg:grid-flow-dense" : ""}`}>

          {/* Gallery */}
          <ScrollReveal className={reversed ? "lg:col-start-2" : ""}>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden", backgroundColor: "rgba(28,25,23,0.04)" }}>
                <Image src={room.images[activeImg]}
                  alt={`${room.name} at Roots Inn, Kigali`}
                  fill className="object-cover"
                  style={{ transition: "opacity 0.25s ease" }}
                  sizes="(max-width:1024px) 100vw, 50vw"
                  priority={room.id === "two-bedroom-apartment"} />
                {room.badge && (
                  <span style={{
                    position: "absolute", top: "1rem", left: "1rem",
                    backgroundColor: "#7C2D2D", color: "#F7F2EA",
                    fontFamily: "var(--font-sans)", fontSize: "0.6rem", fontWeight: 600,
                    letterSpacing: "0.14em", textTransform: "uppercase", padding: "0.3rem 0.7rem",
                  }}>{room.badge}</span>
                )}
              </div>
              {room.images.length > 1 && (
                <div style={{ display: "grid", gridTemplateColumns: `repeat(${room.images.length}, 1fr)`, gap: "0.5rem" }}>
                  {room.images.map((img, i) => (
                    <button key={img} onClick={() => setActiveImg(i)}
                      aria-label={`View image ${i + 1}`}
                      style={{
                        position: "relative", aspectRatio: "4/3", overflow: "hidden", padding: 0, border: "none", cursor: "pointer",
                        outline: i === activeImg ? "2px solid #7C2D2D" : "2px solid transparent",
                        outlineOffset: "2px",
                        opacity: i === activeImg ? 1 : 0.55,
                        transition: "opacity 0.2s ease",
                      }}>
                      <Image src={img} alt={`${room.name} photo ${i + 1}`} fill className="object-cover" sizes="150px" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </ScrollReveal>

          {/* Info */}
          <ScrollReveal delay={120} className={reversed ? "lg:col-start-1 lg:row-start-1" : ""}>
            {room.badge && (
              <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.6rem", fontWeight: 600, letterSpacing: "0.22em", textTransform: "uppercase", color: "#7C2D2D", display: "block", marginBottom: "0.4rem" }}>
                {room.badge}
              </span>
            )}
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.875rem,3vw,2.75rem)", fontWeight: 600, color: "#1C1917", lineHeight: 1.1, marginBottom: "0.75rem" }}>
              {room.name}
            </h2>
            <div style={{ display: "flex", alignItems: "baseline", gap: "0.4rem", marginBottom: "0.75rem" }}>
              <span style={{ fontFamily: "var(--font-serif)", fontSize: "2.5rem", fontWeight: 600, color: "#7C2D2D", lineHeight: 1 }}>${room.price}</span>
              <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.8rem", color: "rgba(28,25,23,0.45)" }}>per night</span>
            </div>
            <p style={{ fontFamily: "var(--font-serif)", fontSize: "1.05rem", fontStyle: "italic", color: "rgba(28,25,23,0.5)", marginBottom: "1rem" }}>
              {room.tagline}
            </p>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.875rem", color: "rgba(28,25,23,0.65)", lineHeight: 1.8, marginBottom: "1.5rem" }}>
              {room.description}
            </p>

            {room.longStayNote && (
              <div style={{ borderLeft: "2px solid #4A6741", padding: "0.75rem 1rem", backgroundColor: "rgba(74,103,65,0.06)", marginBottom: "1.5rem" }}>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.82rem", fontWeight: 500, color: "#4A6741", margin: 0 }}>
                  {room.longStayNote}
                </p>
              </div>
            )}

            {/* Amenities */}
            <div style={{ marginBottom: "2rem" }}>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(28,25,23,0.35)", marginBottom: "0.875rem" }}>
                What's included
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem 1rem" }}>
                {room.amenities.map(a => (
                  <div key={a} style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                    <svg width={13} height={13} viewBox="0 0 16 16" fill="#7C2D2D" style={{ flexShrink: 0, marginTop: "0.15rem" }}>
                      <path d="M13.354 4.646a.5.5 0 010 .708l-7 7a.5.5 0 01-.708 0l-3-3a.5.5 0 01.708-.708L6 11.293l6.646-6.647a.5.5 0 01.708 0z"/>
                    </svg>
                    <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.82rem", color: "rgba(28,25,23,0.65)", lineHeight: 1.45 }}>{a}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              <a href={buildWhatsAppUrl(bookMsg)} target="_blank" rel="noopener noreferrer"
                className="btn-primary" style={{ flex: "1 1 auto", padding: "1rem 1.25rem", fontSize: "0.72rem", minWidth: "140px" }}>
                Book Now
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                className="btn-outline" style={{ flex: "1 1 auto", padding: "1rem 1.25rem", fontSize: "0.72rem", minWidth: "140px" }}>
                Ask a Question
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
