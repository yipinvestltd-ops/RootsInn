import ScrollReveal from "@/components/ui/ScrollReveal";

const items = [
  {
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} width={28} height={28}><path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6M17 13l1.5 6M9 19.5a.5.5 0 110 1 .5.5 0 010-1zm7 0a.5.5 0 110 1 .5.5 0 010-1z"/></svg>,
    name: "Complimentary Breakfast",
    desc: "A proper breakfast every morning — included in your rate, no extras.",
  },
  {
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} width={28} height={28}><path strokeLinecap="round" strokeLinejoin="round" d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z"/></svg>,
    name: "Free High-Speed WiFi",
    desc: "Stable internet throughout the property. Good for work, good for streaming.",
  },
  {
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} width={28} height={28}><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"/></svg>,
    name: "Secure Parking",
    desc: "On-site parking for guests at no extra charge. Your car is looked after.",
  },
  {
    svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} width={28} height={28}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>,
    name: "24/7 Support",
    desc: "Someone is always available. Day or night, we're here when you need us.",
  },
];

export default function TrustStrip() {
  return (
    <section style={{ backgroundColor: "#F7F2EA", borderTop: "1px solid rgba(28,25,23,0.07)", borderBottom: "1px solid rgba(28,25,23,0.07)" }}
      className="section-pad-sm">
      <div className="container-site">
        <ScrollReveal>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span className="eyebrow" style={{ marginBottom: "0.5rem" }}>Included with Every Stay</span>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.625rem,3vw,2.25rem)", fontWeight: 600, color: "#1C1917", marginTop: "0.375rem" }}>
              No surprises at check-in.
            </h2>
          </div>
        </ScrollReveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "2rem" }}
          className="lg:grid-cols-4">
          {items.map((item, i) => (
            <ScrollReveal key={item.name} delay={i * 75}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "0.875rem" }}>
                <div style={{ color: "var(--crimson)" }}>{item.svg}</div>
                <h3 style={{ fontFamily: "var(--font-sans)", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#1C1917", margin: 0 }}>
                  {item.name}
                </h3>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.85rem", color: "rgba(28,25,23,0.55)", lineHeight: 1.65, margin: 0 }}>
                  {item.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
