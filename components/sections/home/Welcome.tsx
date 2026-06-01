import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function Welcome() {
  return (
    <section style={{ backgroundColor: "#F7F2EA" }} className="section-pad">
      <div className="container-site">
        <div style={{ display: "grid", gap: "3rem", alignItems: "center" }}
          className="md:grid-cols-2 md:gap-16">

          {/* Image first on mobile, second on desktop */}
          <ScrollReveal style={{ order: 2 }} className="md:order-1">
            <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden" }}>
              <Image src="/images/rooms/two-bedroom/livingroom.png"
                alt="Spacious living room at Roots Inn with African artwork — warm, furnished, ready to welcome you"
                fill className="object-cover"
                sizes="(max-width:768px) 100vw, 50vw" />
            </div>
            {/* Small caption strip */}
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginTop: "0.875rem", paddingLeft: "0.25rem" }}>
              <div style={{ width: "2rem", height: "2px", backgroundColor: "var(--crimson)" }} />
              <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.68rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(28,25,23,0.35)" }}>
                KG 20 Ave, Kigali
              </span>
            </div>
          </ScrollReveal>

          {/* Text */}
          <ScrollReveal delay={110} style={{ order: 1 }} className="md:order-2">
            <span className="eyebrow" style={{ marginBottom: "0.75rem" }}>Welcome to Roots Inn</span>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 600, color: "#1C1917", lineHeight: 1.1, marginTop: "0.375rem", marginBottom: "1.5rem" }}>
              A good room makes all the difference.
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {[
                "Roots Inn is a small, well-run hotel on KG 20 Ave in Kigali — close to the city center, easy to reach from the airport, and genuinely comfortable to come back to after a long day.",
                "We offer rooms and furnished apartments for short stays and longer ones, all with complimentary breakfast included every morning.",
                "Whether you're here for a conference, a family visit, or a base for exploring Rwanda, you'll find everything you need and nothing you don't.",
              ].map((text, i) => (
                <p key={i} style={{ fontFamily: "var(--font-sans)", fontSize: "0.9rem", color: "rgba(28,25,23,0.65)", lineHeight: 1.8, margin: 0 }}>
                  {text}
                </p>
              ))}
            </div>

            <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <a href="/rooms" className="btn-outline">View Our Rooms</a>
              <a href="/contact"
                style={{ fontFamily: "var(--font-sans)", fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(28,25,23,0.45)", textDecoration: "underline", textUnderlineOffset: "4px", display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                Make an enquiry →
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
