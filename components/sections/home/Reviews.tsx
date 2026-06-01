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

// Alternating background for visual variety
const cardBg = ["#F7F2EA", "#EDE5D8", "#F7F2EA"];

export default function Reviews() {
  const preview = testimonials.slice(0, 3);
  return (
    <section style={{ backgroundColor: "#F7F2EA" }} className="section-pad">
      <div className="container-site">
        <ScrollReveal>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "1rem", marginBottom: "3rem" }}>
            <div>
              <span className="eyebrow" style={{ marginBottom: "0.5rem" }}>Guest Experiences</span>
              <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 600, color: "#1C1917", lineHeight: 1.1, marginTop: "0.375rem", margin: 0 }}>
                What our guests say
              </h2>
            </div>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.82rem", color: "rgba(28,25,23,0.45)" }}>
              We let the reviews speak for themselves.
            </p>
          </div>
        </ScrollReveal>

        <div style={{ display: "grid", gap: "1.25rem" }} className="md:grid-cols-3">
          {preview.map((t, i) => (
            <ScrollReveal key={t.id} delay={i * 90}>
              <div style={{
                backgroundColor: cardBg[i % 3],
                padding: "1.75rem",
                display: "flex", flexDirection: "column",
                height: "100%",
                borderLeft: i === 1 ? "3px solid #7C2D2D" : "none",
              }}>
                <Stars />
                <blockquote style={{
                  fontFamily: "var(--font-sans)", fontSize: "0.875rem", fontWeight: 400,
                  color: "rgba(28,25,23,0.7)", lineHeight: 1.75,
                  flex: 1, marginBottom: "1.5rem", fontStyle: "normal", margin: "0 0 1.5rem 0",
                }}>
                  "{t.quote}"
                </blockquote>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginTop: "auto", paddingTop: "1rem", borderTop: "1px solid rgba(28,25,23,0.08)" }}>
                  <div style={{
                    width: "2.25rem", height: "2.25rem", borderRadius: "9999px",
                    backgroundColor: "rgba(124,45,45,0.08)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <span style={{ fontFamily: "var(--font-serif)", fontSize: "0.95rem", fontWeight: 600, color: "#7C2D2D" }}>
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

        <ScrollReveal delay={180}>
          <div style={{ textAlign: "center", marginTop: "2.25rem" }}>
            <a href="/contact"
              style={{ fontFamily: "var(--font-sans)", fontSize: "0.8rem", color: "rgba(28,25,23,0.45)", textDecoration: "underline", textUnderlineOffset: "4px" }}>
              Read all six reviews →
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
