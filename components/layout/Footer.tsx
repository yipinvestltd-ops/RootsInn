import Link from "next/link";
import { WHATSAPP_URL, PHONE, EMAIL, ADDRESS } from "@/lib/constants";

const links = [
  { href: "/",         label: "Home" },
  { href: "/rooms",    label: "Rooms & Pricing" },
  { href: "/services", label: "Services" },
  { href: "/gallery",  label: "Gallery" },
  { href: "/contact",  label: "Reviews & Contact" },
];

const s = {
  section: { fontFamily: "var(--font-sans)", fontSize: "0.62rem", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase" as const, color: "rgba(247,242,234,0.3)", marginBottom: "1.25rem" } as React.CSSProperties,
  link:    { fontFamily: "var(--font-sans)", fontSize: "0.85rem", color: "rgba(247,242,234,0.6)", textDecoration: "none", display: "block", marginBottom: "0.65rem" } as React.CSSProperties,
};

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#2D1F14", color: "rgba(247,242,234,0.75)" }}>
      <div className="container-site" style={{ paddingTop: "4rem", paddingBottom: "4rem" }}>
        <div style={{ display: "grid", gap: "3rem" }} className="md:grid-cols-3 md:gap-8">

          {/* Brand */}
          <div>
            <Link href="/"
              style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem", fontWeight: 600, color: "#F7F2EA", textDecoration: "none", display: "block", marginBottom: "1rem" }}>
              Roots Inn
            </Link>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.85rem", fontWeight: 300, color: "rgba(247,242,234,0.5)", lineHeight: 1.75, maxWidth: "20rem" }}>
              A small, well-run hotel on KG 20 Ave, Kigali. Rooms and apartments for short stays and long ones — with breakfast included every morning.
            </p>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.62rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(247,242,234,0.25)", marginTop: "1.5rem" }}>
              Your Home in Kigali.
            </p>
          </div>

          {/* Links */}
          <div>
            <p style={s.section}>Quick Links</p>
            <nav>
              {links.map(l => (
                <Link key={l.href} href={l.href} style={s.link}
                  className="hover:text-ivory transition-colors duration-200">
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p style={s.section}>Get in Touch</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.6rem", color: "rgba(247,242,234,0.3)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.2rem" }}>Address</p>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.85rem", color: "rgba(247,242,234,0.6)" }}>{ADDRESS}</p>
              </div>
              <div>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.6rem", color: "rgba(247,242,234,0.3)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.2rem" }}>Phone</p>
                <a href={`tel:${PHONE.replace(/\s/g,"")}`}
                  style={{ fontFamily: "var(--font-sans)", fontSize: "0.85rem", color: "rgba(247,242,234,0.6)", textDecoration: "none" }}>
                  {PHONE}
                </a>
              </div>
              <div>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.6rem", color: "rgba(247,242,234,0.3)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.2rem" }}>Email</p>
                <a href={`mailto:${EMAIL}`}
                  style={{ fontFamily: "var(--font-sans)", fontSize: "0.85rem", color: "rgba(247,242,234,0.6)", textDecoration: "none" }}>
                  {EMAIL}
                </a>
              </div>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontFamily: "var(--font-sans)", fontSize: "0.85rem", color: "rgba(247,242,234,0.6)", textDecoration: "none" }}>
                <svg viewBox="0 0 24 24" fill="#25D366" width={15} height={15}>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                WhatsApp us
              </a>
            </div>
          </div>
        </div>
      </div>

      <div style={{ borderTop: "1px solid rgba(247,242,234,0.08)" }}>
        <div className="container-site" style={{ paddingTop: "1.25rem", paddingBottom: "1.25rem", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "0.5rem" }}>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.72rem", color: "rgba(247,242,234,0.25)", margin: 0 }}>
            © {new Date().getFullYear()} Roots Inn. Kigali, Rwanda. All rights reserved.
          </p>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.72rem", color: "rgba(247,242,234,0.25)", margin: 0 }}>
            Made with care in Kigali
          </p>
        </div>
      </div>
    </footer>
  );
}
