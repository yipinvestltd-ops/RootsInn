import Image from "next/image";
import { attractions } from "@/lib/data";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function AttractionsGrid() {
  return (
    <section style={{ backgroundColor: "#EDE5D8" }} className="section-pad">
      <div className="container-site">
        <ScrollReveal>
          <div style={{ marginBottom: "2.5rem" }}>
            <span className="eyebrow" style={{ marginBottom: "0.5rem" }}>Beyond Your Room</span>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "1rem", marginTop: "0.375rem" }}>
              <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 600, color: "#1C1917", lineHeight: 1.1, maxWidth: "18rem", margin: 0 }}>
                Kigali & Beyond
              </h2>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.85rem", color: "rgba(28,25,23,0.55)", maxWidth: "30rem", lineHeight: 1.7, margin: 0 }}>
                Rwanda is one of the most remarkable countries on the continent. Gorillas in the north, ancient rainforest in the south, clean city streets in between. Roots Inn puts you at the center of all of it.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Grid: 2-col mobile → 3-col tablet → 5-col desktop */}
        <div style={{ display: "grid", gap: "0.625rem" }}
          className="grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {attractions.map((item, i) => {
            // First and sixth items span 2 columns on desktop for visual rhythm
            const wide = (i === 0 || i === 5);
            return (
              <ScrollReveal key={item.id} delay={i * 45}
                style={{ gridColumn: wide ? "span 2 / span 2" : "span 1" }}
                className="lg:col-span-auto">
                <div style={{ position: "relative", aspectRatio: "1/1", overflow: "hidden", cursor: "default" }}>
                  <Image src={item.image}
                    alt={`${item.name}, Rwanda`}
                    fill className="object-cover"
                    style={{ transition: "transform 0.55s ease" }}
                    sizes="(max-width:640px) 50vw,(max-width:1024px) 33vw,20vw" />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.08) 55%, transparent 100%)" }} />
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "0.875rem" }}>
                    <span style={{ display: "block", fontFamily: "var(--font-sans)", fontSize: "0.6rem", fontWeight: 500, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(247,242,234,0.55)", marginBottom: "0.2rem" }}>
                      {item.label}
                    </span>
                    <h3 style={{ fontFamily: "var(--font-sans)", fontSize: "0.75rem", fontWeight: 600, color: "#F7F2EA", lineHeight: 1.3, margin: 0 }}>
                      {item.name}
                    </h3>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
