import type { Metadata } from "next";
import Image from "next/image";
import { WHATSAPP_URL } from "@/lib/constants";
import TestimonialsGrid from "@/components/sections/contact/TestimonialsGrid";
import FAQFull from "@/components/sections/contact/FAQFull";
import MapSection from "@/components/sections/contact/MapSection";
import InquiryForm from "@/components/sections/contact/InquiryForm";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Reviews & Contact",
  description:
    "Guest reviews, FAQs, and contact for Roots Inn — KG 20 Ave, Kigali, Rwanda. Get directions, send an inquiry, or book via WhatsApp. +250 780 967 647.",
};

export default function ContactPage() {
  return (
    <>
      {/* Page hero */}
      <div style={{
        position: "relative", height: "45vh", minHeight: "300px", maxHeight: "440px",
        overflow: "hidden", backgroundColor: "#2D1F14",
        marginTop: "4.5rem",
      }}>
        <Image src="/images/dining/top-view-dining.png"
          alt="Rooftop terrace at Roots Inn with Kigali city views at dusk"
          fill className="object-cover" style={{ objectPosition: "center 30%" }}
          priority sizes="100vw" />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.25), rgba(0,0,0,0.72))" }} />
        <div style={{ position: "relative", zIndex: 10, height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 1.25rem" }}>
          <span className="eyebrow" style={{ color: "rgba(247,242,234,0.6)", marginBottom: "0.75rem" }}>Trusted by guests worldwide</span>
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2.5rem,6vw,4.5rem)", fontWeight: 600, color: "#F7F2EA", lineHeight: 1, marginBottom: "0.75rem" }}>
            Reviews & Contact
          </h1>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: "1rem", color: "rgba(247,242,234,0.7)", maxWidth: "26rem" }}>
            Trusted by guests from across Africa and around the world.
          </p>
        </div>
      </div>

      {/* Testimonials */}
      <TestimonialsGrid />

      {/* FAQ */}
      <FAQFull />

      {/* Map + Contact */}
      <MapSection />

      {/* Inquiry form */}
      <section style={{ backgroundColor: "#EDE5D8" }} className="section-pad">
        <div className="container-site">
          <div style={{ display: "grid", gap: "3rem", alignItems: "start" }}
            className="lg:grid-cols-2 lg:gap-20">

            <ScrollReveal>
              <span className="eyebrow" style={{ marginBottom: "0.75rem" }}>Make a Booking</span>
              <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 600, color: "#1C1917", lineHeight: 1.1, marginTop: "0.375rem", marginBottom: "1rem" }}>
                Send us a message
              </h2>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.875rem", color: "rgba(28,25,23,0.6)", lineHeight: 1.8, marginBottom: "1.75rem" }}>
                Tell us your dates and preferred room type. We'll confirm availability and reply the same day.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {[
                  "We respond to every inquiry within one hour.",
                  "No deposit required to hold a tentative booking.",
                  "We can answer questions before you commit to anything.",
                ].map((text) => (
                  <div key={text} style={{ display: "flex", alignItems: "flex-start", gap: "0.875rem" }}>
                    <div style={{ width: "3px", minHeight: "2.5rem", backgroundColor: "#7C2D2D", flexShrink: 0, marginTop: "0.1rem" }} />
                    <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.875rem", color: "rgba(28,25,23,0.62)", lineHeight: 1.7, margin: 0 }}>{text}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={120}>
              <div style={{ backgroundColor: "#F7F2EA", padding: "2rem" }}>
                <InquiryForm />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section style={{ backgroundColor: "#2D1F14" }} className="section-pad-sm">
        <div className="container-site">
          <ScrollReveal>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", alignItems: "flex-start" }}
              className="md:flex-row md:items-center md:justify-between">
              <div>
                <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.5rem,3vw,2.25rem)", fontWeight: 600, color: "#F7F2EA", marginBottom: "0.4rem" }}>
                  Still have questions?
                </h2>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.875rem", color: "rgba(247,242,234,0.5)" }}>
                  We're on WhatsApp. It's the fastest way to reach us.
                </p>
              </div>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                className="btn-outline-light"
                style={{ flexShrink: 0, padding: "1rem 2.25rem", fontSize: "0.75rem" }}>
                Chat with Us
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
