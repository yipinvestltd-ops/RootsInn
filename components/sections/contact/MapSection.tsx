import { GOOGLE_MAPS_DIRECTIONS, PHONE, EMAIL, ADDRESS, WHATSAPP_URL } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function MapSection() {
  return (
    <section id="location" className="section-pad bg-ivory">
      <div className="container-site">
        <ScrollReveal className="mb-10">
          <p className="eyebrow mb-3">How to Find Us</p>
          <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-semibold text-charcoal leading-tight mb-3">
            Find Us in Kigali
          </h2>
          <p className="font-sans text-base text-charcoal/60 max-w-lg leading-relaxed">
            We're located on KG 20 Ave in Kigali — easy to reach from the airport, the city center, and Kigali's main business districts. If you're navigating for the first time, tap the button below and we'll guide you directly.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* Map — takes 3 columns on desktop */}
          <ScrollReveal className="lg:col-span-3">
            <div className="relative overflow-hidden rounded-sm shadow-md">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3987.492594338884!2d30.12991677580397!3d-1.9440983980539065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19dca71581b6df8f%3A0xcc8a847345942541!2sRoots%20Inn!5e0!3m2!1sen!2srw!4v1700000000000!5m2!1sen!2srw"
                width="100%"
                height="420"
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Roots Inn location on Google Maps — KG 20 Ave, Kigali, Rwanda"
                className="w-full"
              />
            </div>
            <div className="mt-4">
              <a
                href={GOOGLE_MAPS_DIRECTIONS}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2 py-3.5"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                Get Directions
              </a>
            </div>
          </ScrollReveal>

          {/* Contact panel — 2 columns on desktop */}
          <ScrollReveal delay={120} className="lg:col-span-2">
            <div className="bg-[#EDE5D8] p-7 md:p-8 h-full">
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-6">Get in touch</h3>
              <p className="font-sans text-sm text-charcoal/60 leading-relaxed mb-8">
                We reply quickly. Whether you have a question about availability, need help choosing a room, or want to arrange an airport pickup — reach out and we'll sort it.
              </p>

              <div className="space-y-5">
                {/* Address */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-crimson/10 flex items-center justify-center shrink-0 mt-0.5">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#7C2D2D" strokeWidth={1.5} className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-sans text-xs font-medium uppercase tracking-wider text-charcoal/40 mb-0.5">Address</p>
                    <p className="font-sans text-sm text-charcoal/70">{ADDRESS}</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-crimson/10 flex items-center justify-center shrink-0 mt-0.5">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#7C2D2D" strokeWidth={1.5} className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.338c0-1.24 1.051-2.24 2.356-2.24.652 0 1.252.24 1.705.638l2.133 1.9a2.21 2.21 0 01.527 2.578l-.487.973a.513.513 0 00.085.577l3.888 3.888a.513.513 0 00.576.085l.974-.487a2.21 2.21 0 012.578.527l1.9 2.133c.397.453.637 1.053.637 1.705 0 1.305-1 2.356-2.24 2.356-6.578 0-13.5-6.922-13.5-13.5v-.033z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-sans text-xs font-medium uppercase tracking-wider text-charcoal/40 mb-0.5">Phone</p>
                    <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="font-sans text-sm text-charcoal/70 hover:text-crimson transition-colors">
                      {PHONE}
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-green-500/10 flex items-center justify-center shrink-0 mt-0.5">
                    <svg viewBox="0 0 24 24" fill="#25D366" className="w-4 h-4">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-sans text-xs font-medium uppercase tracking-wider text-charcoal/40 mb-0.5">WhatsApp</p>
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-sans text-sm text-charcoal/70 hover:text-crimson transition-colors">
                      {PHONE}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-crimson/10 flex items-center justify-center shrink-0 mt-0.5">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#7C2D2D" strokeWidth={1.5} className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-sans text-xs font-medium uppercase tracking-wider text-charcoal/40 mb-0.5">Email</p>
                    <a href={`mailto:${EMAIL}`} className="font-sans text-sm text-charcoal/70 hover:text-crimson transition-colors break-all">
                      {EMAIL}
                    </a>
                  </div>
                </div>

                <div className="pt-2 border-t border-charcoal/10">
                  <p className="font-sans text-xs text-charcoal/40 italic">
                    We're available 24/7 for our guests. Response time is typically under one hour.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
