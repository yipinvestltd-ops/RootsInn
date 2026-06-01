"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { WHATSAPP_URL } from "@/lib/constants";

const slides = [
  { src: "/images/hero/hero-4.png",            alt: "Roots Inn courtyard and gardens at golden hour — KG 20 Ave, Kigali" },
  { src: "/images/hero/hero-1.png",            alt: "Roots Inn exterior facade illuminated at dusk" },
  { src: "/images/hero/hero-3.png",            alt: "Aerial view of Roots Inn gardens with Kigali at night" },
  { src: "/images/dining/top-view-dining.png", alt: "Rooftop terrace restaurant at Roots Inn with Kigali skyline" },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [ready,   setReady]   = useState(false);

  useEffect(() => {
    setReady(true);
    const t = setInterval(() => setCurrent(p => (p + 1) % slides.length), 5500);
    return () => clearInterval(t);
  }, []);

  return (
    <section style={{
      position: "relative",
      height: "100svh",
      minHeight: "600px",
      maxHeight: "940px",
      overflow: "hidden",
      backgroundColor: "#2D1F14",
    }}>
      {/* Slides */}
      {slides.map((slide, i) => (
        <div key={slide.src} style={{
          position: "absolute", inset: 0,
          opacity: i === current ? 1 : 0,
          transition: "opacity 1.1s ease-in-out",
        }}>
          <Image src={slide.src} alt={slide.alt} fill
            className="object-cover object-center" priority={i === 0} sizes="100vw" />
        </div>
      ))}

      {/* Gradient */}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.15) 40%, rgba(0,0,0,0.72) 100%)",
      }} />

      {/* Content */}
      <div style={{
        position: "relative", zIndex: 10,
        height: "100%",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        textAlign: "center", padding: "0 1.25rem",
        opacity: ready ? 1 : 0,
        transform: ready ? "translateY(0)" : "translateY(12px)",
        transition: "opacity 0.75s ease, transform 0.75s ease",
      }}>
        <p style={{
          fontFamily: "var(--font-sans)", fontSize: "0.65rem", fontWeight: 500,
          letterSpacing: "0.32em", textTransform: "uppercase",
          color: "rgba(247,242,234,0.65)", marginBottom: "1rem",
        }}>
          Kigali, Rwanda
        </p>

        <h1 style={{
          fontFamily: "var(--font-serif)",
          fontSize: "clamp(3.75rem, 11vw, 7.5rem)",
          fontWeight: 600, lineHeight: 1,
          color: "#F7F2EA",
          letterSpacing: "-0.02em",
          marginBottom: "0.75rem",
        }}>
          Roots Inn
        </h1>

        <p style={{
          fontFamily: "var(--font-serif)",
          fontSize: "clamp(1.125rem, 3vw, 1.625rem)",
          fontWeight: 400, fontStyle: "italic",
          color: "rgba(247,242,234,0.8)",
          marginBottom: "2.5rem",
          maxWidth: "28rem",
        }}>
          Your Home in Kigali.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", alignItems: "center" }}
          className="sm:flex-row sm:gap-4">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
            className="btn-primary" style={{ padding: "1rem 2rem", fontSize: "0.75rem", minWidth: "160px" }}>
            Book Now
          </a>
          <a href="/rooms" className="btn-outline-light"
            style={{ padding: "1rem 2rem", fontSize: "0.75rem", minWidth: "160px" }}>
            View Rooms
          </a>
        </div>
      </div>

      {/* Dots */}
      <div style={{
        position: "absolute", bottom: "1.75rem", left: "50%", transform: "translateX(-50%)",
        zIndex: 10, display: "flex", gap: "0.5rem", alignItems: "center",
      }}>
        {slides.map((_, i) => (
          <button key={i} onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
            style={{
              border: "none", cursor: "pointer", padding: 0,
              borderRadius: "9999px", backgroundColor: "#F7F2EA",
              width: i === current ? "2rem" : "0.375rem",
              height: "0.375rem",
              opacity: i === current ? 1 : 0.35,
              transition: "width 0.35s ease, opacity 0.35s ease",
            }} />
        ))}
      </div>

      {/* Scroll cue */}
      <div className="hidden md:flex" style={{
        position: "absolute", right: "1.5rem", bottom: "2rem", zIndex: 10,
        flexDirection: "column", alignItems: "center", gap: "0.5rem",
      }}>
        <div style={{ width: "1px", height: "3rem", backgroundColor: "rgba(247,242,234,0.25)",
          animation: "pulse 2s ease-in-out infinite alternate" }} />
      </div>
    </section>
  );
}
