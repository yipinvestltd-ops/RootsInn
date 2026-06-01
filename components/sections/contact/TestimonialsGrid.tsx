import { testimonials } from "@/lib/data";
import ScrollReveal from "@/components/ui/ScrollReveal";

function Stars() {
  return (
    <div style={{ display: "flex", gap: "0.2rem", marginBottom: "1rem" }}>
      {[1,2,3,4,5].map(i => (
        <svg key={i} viewBox="0 0 16 16" fill="#B8892A" width={13} height={13}>
          <path d="M8 1.25l1.854 3.756 4.146.602-3 2.923.708 4.129L8 10.5l-3.708 1.16.708-4.129-3-2.923 4.146-.602L8 1.25z"/>
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsGrid() {
  return (
    <section style={{ backgroundColor: "#EDE5D8" }} className="section-pad">
      <div className="container-site">
        <ScrollReveal>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "1rem", marginBottom: "3rem" }}>
            <div>
              <span className="eyebrow" style={{ marginBottom: "0.5rem" }}>Guest Experiences</span>
              <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 600, color: "#1C1917", lineHeight: 1.1, marginTop: "0.375rem", margin: 0 }}>
                What our guests say
              </h2>
            </div>
            <a href="https://maps.google.com/?q=Roots+Inn+Kigali"
              target="_blank" rel="noopener noreferrer"
              style={{ fontFamily: "var(--font-sans)", fontSize: "0.8rem", color: "rgba(28,25,23,0.45)", textDecoration: "underline", textUnderlineOffset: "4px", whiteSpace: "nowrap" }}>
              Read more on Google →
            </a>
          </div>
        </ScrollReveal>

        <div style={{ display: "grid", gap: "1rem" }} className="md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.id} delay={i * 60}>
              <div style={{
                backgroundColor: "#F7F2EA",
                padding: "1.75rem 2rem",
                display: "flex", flexDirection: "column",
                height: "100%",
                borderTop: i < 3 ? "3px solid #7C2D2D" : "3px solid #EDE5D8",
              }}>
                <Stars />
                <blockquote style={{
                  fontFamily: "var(--font-sans)", fontSize: "0.875rem",
                  color: "rgba(28,25,23,0.68)", lineHeight: 1.8,
                  flex: 1, margin: "0 0 1.5rem 0",
                }}>
                  "{t.quote}"
                </blockquote>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", paddingTop: "1rem", borderTop: "1px solid rgba(28,25,23,0.07)" }}>
                  <div style={{
                    width: "2.25rem", height: "2.25rem", borderRadius: "9999px",
                    backgroundColor: "rgba(124,45,45,0.08)",
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  }}>
                    <span style={{ fontFamily: "var(--font-serif)", fontSize: "0.9rem", fontWeight: 600, color: "#7C2D2D" }}>
                      {t.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.82rem", fontWeight: 600, color: "#1C1917", margin: 0 }}>{t.name}</p>
                    <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.72rem", color: "rgba(28,25,23,0.4)", margin: 0 }}>{t.type} · {t.location}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
