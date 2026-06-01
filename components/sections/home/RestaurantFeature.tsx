import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function RestaurantFeature() {
  return (
    <section style={{ backgroundColor: "#F7F2EA" }} className="section-pad">
      <div className="container-site">
        <ScrollReveal>
          <span className="eyebrow" style={{ marginBottom: "1.5rem" }}>Dining at Roots Inn</span>
        </ScrollReveal>

        <div style={{ display: "grid" }} className="lg:grid-cols-12">
          {/* Image — 7 cols */}
          <ScrollReveal className="lg:col-span-7">
            <div style={{ position: "relative", aspectRatio: "3/2" }} className="lg:min-h-[520px] lg:aspect-auto">
              <Image src="/images/dining/top-view-dining.png"
                alt="Candlelit rooftop terrace at Roots Inn — dining above Kigali at sunset"
                fill className="object-cover object-center"
                sizes="(max-width:1024px) 100vw, 58vw" />
            </div>
          </ScrollReveal>

          {/* Dark panel — 5 cols */}
          <ScrollReveal delay={130} className="lg:col-span-5">
            <div style={{
              backgroundColor: "#2D1F14",
              display: "flex", flexDirection: "column", justifyContent: "center",
              padding: "2.5rem 2rem",
              height: "100%",
            }} className="lg:px-12 lg:py-16">
              <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2rem,3.5vw,2.875rem)", fontWeight: 600, color: "#F7F2EA", lineHeight: 1.05, marginBottom: "1.25rem" }}>
                Dinner above Kigali.
              </h2>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.875rem", fontWeight: 300, color: "rgba(247,242,234,0.6)", lineHeight: 1.8, marginBottom: "0.75rem" }}>
                Our rooftop terrace overlooks the city — candlelit tables, fresh food, and Kigali's skyline stretching out in every direction.
              </p>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.875rem", fontWeight: 300, color: "rgba(247,242,234,0.6)", lineHeight: 1.8, marginBottom: "2rem" }}>
                Open for breakfast, lunch, and dinner. Guests and non-guests welcome.
              </p>

              {/* Three food thumbnails */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "0.5rem", marginBottom: "2rem" }}>
                {[
                  { src: "/images/dining/breakfast-1.jpg", alt: "Morning breakfast spread at Roots Inn" },
                  { src: "/images/dining/meal-1.jpg",      alt: "Grilled steak at Roots Inn restaurant" },
                  { src: "/images/dining/dining-area.png", alt: "Warm indoor dining room at Roots Inn" },
                ].map(img => (
                  <div key={img.src} style={{ position: "relative", aspectRatio: "1/1", overflow: "hidden", opacity: 0.65 }}>
                    <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="100px" />
                  </div>
                ))}
              </div>

              <Link href="/services" className="btn-outline-light" style={{ alignSelf: "flex-start" }}>
                View Dining & Services
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
