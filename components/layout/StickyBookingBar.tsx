"use client";
import { useState, useEffect } from "react";
import { WHATSAPP_URL } from "@/lib/constants";

export default function StickyBookingBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.55);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="md:hidden"
      style={{
        position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 30,
        transform: visible ? "translateY(0)" : "translateY(100%)",
        transition: "transform 0.3s ease",
      }}>
      <div style={{
        backgroundColor: "#2D1F14",
        borderTop: "1px solid rgba(247,242,234,0.1)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0.85rem 1rem",
        gap: "0.75rem",
      }}>
        <div>
          <p style={{ fontFamily: "var(--font-serif)", color: "#F7F2EA", fontSize: "1.05rem", fontWeight: 600, lineHeight: 1, margin: 0 }}>
            From $30 / night
          </p>
          <p style={{ fontFamily: "var(--font-sans)", color: "rgba(247,242,234,0.45)", fontSize: "0.7rem", marginTop: "0.2rem" }}>
            Breakfast included
          </p>
        </div>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
          className="btn-primary"
          style={{ padding: "0.75rem 1.25rem", fontSize: "0.68rem", flexShrink: 0 }}>
          Book Now →
        </a>
      </div>
    </div>
  );
}
