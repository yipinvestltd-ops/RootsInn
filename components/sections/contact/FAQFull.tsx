import { faqs } from "@/lib/data";
import FAQAccordion from "@/components/ui/FAQAccordion";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function FAQFull() {
  return (
    <section id="faq" style={{ backgroundColor: "#F7F2EA" }} className="section-pad">
      <div className="container-site">
        <div style={{ maxWidth: "48rem", margin: "0 auto" }}>
          <ScrollReveal>
            <span className="eyebrow" style={{ marginBottom: "0.5rem" }}>Common Questions</span>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 600, color: "#1C1917", lineHeight: 1.1, marginTop: "0.375rem", marginBottom: "2.5rem" }}>
              Everything you need to know
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={80}>
            <FAQAccordion items={faqs} />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
