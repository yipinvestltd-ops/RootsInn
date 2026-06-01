import Link from "next/link";
import { faqs } from "@/lib/data";
import FAQAccordion from "@/components/ui/FAQAccordion";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function FAQPreview() {
  return (
    <section style={{ backgroundColor: "#EDE5D8" }} className="section-pad">
      <div className="container-site">
        <div style={{ display: "grid", gap: "3rem" }} className="md:grid-cols-2 md:gap-20">
          <ScrollReveal>
            <span className="eyebrow" style={{ marginBottom: "0.5rem" }}>Common Questions</span>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.875rem,3.5vw,2.75rem)", fontWeight: 600, color: "#1C1917", lineHeight: 1.1, marginTop: "0.375rem", marginBottom: "1rem" }}>
              Good to know before you arrive
            </h2>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.875rem", color: "rgba(28,25,23,0.55)", lineHeight: 1.75, marginBottom: "2rem" }}>
              Everything from check-in to breakfast. If you don't see your question here, we're a WhatsApp message away.
            </p>
            <Link href="/contact#faq" className="btn-outline">All FAQs</Link>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <FAQAccordion items={faqs} limit={4} />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
