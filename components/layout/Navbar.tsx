"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { WHATSAPP_URL } from "@/lib/constants";

const navLinks = [
  { href: "/",        label: "Home" },
  { href: "/rooms",   label: "Rooms & Pricing" },
  { href: "/services",label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const pathname = usePathname();
  const isHome   = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 64);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const transparent = isHome && !scrolled;

  return (
    <>
      <header
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
          backgroundColor: transparent ? "transparent" : "#F7F2EA",
          boxShadow: transparent ? "none" : "0 1px 0 rgba(28,25,23,0.08)",
          transition: "background-color 0.3s ease, box-shadow 0.3s ease",
        }}
      >
        <div className="container-site">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "4.5rem" }}>

            {/* Book Now — mobile left */}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
              className="btn-primary md:hidden"
              style={{ padding: "0.55rem 1rem", fontSize: "0.65rem" }}>
              Book Now
            </a>

            {/* Logo — centered mobile, left desktop */}
            <Link href="/"
              style={{
                position: "absolute", left: "50%", transform: "translateX(-50%)",
                fontFamily: "var(--font-serif)", fontSize: "1.375rem", fontWeight: 600,
                color: transparent ? "#F7F2EA" : "#1C1917",
                letterSpacing: "0.02em", textDecoration: "none",
                transition: "color 0.3s ease",
              }}
              className="md:static md:translate-x-0">
              Roots Inn
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex" style={{ alignItems: "center", gap: "2rem" }}>
              {navLinks.map(link => (
                <Link key={link.href} href={link.href}
                  style={{
                    fontFamily: "var(--font-sans)", fontSize: "0.68rem", fontWeight: 500,
                    letterSpacing: "0.16em", textTransform: "uppercase", textDecoration: "none",
                    color: transparent ? "rgba(247,242,234,0.82)" : "rgba(28,25,23,0.65)",
                    borderBottom: pathname === link.href ? "1.5px solid currentColor" : "1.5px solid transparent",
                    paddingBottom: "2px",
                    transition: "color 0.2s ease, border-color 0.2s ease",
                  }}>
                  {link.label}
                </Link>
              ))}
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                className="btn-primary" style={{ marginLeft: "0.5rem", padding: "0.65rem 1.4rem" }}>
                Book Now
              </a>
            </nav>

            {/* Hamburger */}
            <button onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}
              className="md:hidden"
              style={{
                width: "2.5rem", height: "2.5rem", display: "flex",
                flexDirection: "column", alignItems: "center", justifyContent: "center",
                gap: "5px", background: "none", border: "none", cursor: "pointer", padding: 0,
                color: transparent ? "#F7F2EA" : "#1C1917",
              }}>
              {[0,1,2].map(i => (
                <span key={i} style={{
                  display: "block", width: "22px", height: "1.5px",
                  backgroundColor: "currentColor",
                  transformOrigin: "center",
                  transition: "transform 0.28s ease, opacity 0.28s ease",
                  transform: open
                    ? i === 0 ? "translateY(6.5px) rotate(45deg)"
                    : i === 2 ? "translateY(-6.5px) rotate(-45deg)" : "scaleX(0)"
                    : "none",
                  opacity: open && i === 1 ? 0 : 1,
                }} />
              ))}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 40,
        backgroundColor: "#2D1F14",
        display: "flex", flexDirection: "column",
        opacity: open ? 1 : 0,
        pointerEvents: open ? "auto" : "none",
        transition: "opacity 0.3s ease",
      }} className="md:hidden">
        <div style={{
          flex: 1, display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", gap: "2rem", padding: "2rem",
        }}>
          <Link href="/"
            style={{ fontFamily: "var(--font-serif)", fontSize: "2rem", fontWeight: 600, color: "#F7F2EA", textDecoration: "none", marginBottom: "1rem" }}>
            Roots Inn
          </Link>
          {navLinks.map((link, i) => (
            <Link key={link.href} href={link.href}
              style={{
                fontFamily: "var(--font-sans)", fontSize: "1rem", fontWeight: 400,
                letterSpacing: "0.2em", textTransform: "uppercase", textDecoration: "none",
                color: pathname === link.href ? "#F7F2EA" : "rgba(247,242,234,0.5)",
                transition: "color 0.2s ease",
                transitionDelay: open ? `${i * 40}ms` : "0ms",
              }}>
              {link.label}
            </Link>
          ))}
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
            className="btn-outline-light"
            style={{ marginTop: "1.5rem", padding: "1rem 2.5rem", fontSize: "0.8rem" }}>
            Book Now
          </a>
        </div>
        <div style={{ padding: "0 2rem 3rem", textAlign: "center" }}>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.65rem", color: "rgba(247,242,234,0.3)", letterSpacing: "0.2em", textTransform: "uppercase" }}>
            KG 20 Ave, Kigali, Rwanda
          </p>
        </div>
      </div>
    </>
  );
}
