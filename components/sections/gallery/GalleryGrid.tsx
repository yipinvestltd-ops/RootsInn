"use client";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { galleryImages } from "@/lib/data";

const categories = ["All", "Property", "Rooms", "Dining", "Kigali & Beyond"];

export default function GalleryGrid() {
  const [active, setActive]     = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered =
    active === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === active);

  const openLightbox = (i: number) => {
    setLightbox(i);
    document.body.classList.add("lightbox-open");
  };
  const closeLightbox = () => {
    setLightbox(null);
    document.body.classList.remove("lightbox-open");
  };

  const next = useCallback(() => {
    if (lightbox === null) return;
    setLightbox((p) => (p! + 1) % filtered.length);
  }, [lightbox, filtered.length]);

  const prev = useCallback(() => {
    if (lightbox === null) return;
    setLightbox((p) => (p! - 1 + filtered.length) % filtered.length);
  }, [lightbox, filtered.length]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (lightbox === null) return;
      if (e.key === "Escape")      closeLightbox();
      if (e.key === "ArrowRight")  next();
      if (e.key === "ArrowLeft")   prev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lightbox, next, prev]);

  return (
    <div>
      {/* Filter tabs */}
      <div style={{
        display: "flex", overflowX: "auto", gap: 0,
        borderBottom: "1px solid rgba(28,25,23,0.1)",
        marginBottom: "2rem",
        scrollbarWidth: "none",
      }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => { setActive(cat); setLightbox(null); }}
            aria-pressed={active === cat}
            style={{
              flexShrink: 0,
              fontFamily: "var(--font-sans)",
              fontSize: "0.68rem",
              fontWeight: 500,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              padding: "1rem 1.25rem",
              minHeight: "48px", // WCAG touch target
              border: "none",
              borderBottom: active === cat ? "2px solid #7C2D2D" : "2px solid transparent",
              backgroundColor: "transparent",
              color: active === cat ? "#1C1917" : "rgba(28,25,23,0.4)",
              cursor: "pointer",
              whiteSpace: "nowrap",
              transition: "color 0.2s ease, border-color 0.2s ease",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry grid */}
      <div style={{ columns: "2", columnGap: "0.75rem" }} className="md:columns-3 lg:columns-4">
        {filtered.map((img, i) => (
          <div
            key={`${img.src}-${active}-${i}`}
            onClick={() => openLightbox(i)}
            role="button"
            tabIndex={0}
            aria-label={`View: ${img.alt}`}
            onKeyDown={(e) => e.key === "Enter" && openLightbox(i)}
            style={{
              breakInside: "avoid",
              marginBottom: "0.75rem",
              cursor: "pointer",
              overflow: "hidden",
              display: "block",
              position: "relative",
            }}
          >
            <Image
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              style={{ width: "100%", height: "auto", display: "block", transition: "transform 0.45s ease" }}
              sizes="(max-width:640px) 50vw,(max-width:1024px) 33vw,25vw"
              className="gallery-thumb"
            />
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onClick={closeLightbox}
          style={{
            position: "fixed", inset: 0, zIndex: 50,
            backgroundColor: "rgba(0,0,0,0.96)",
            display: "flex", alignItems: "center", justifyContent: "center",
            padding: "1rem",
          }}
        >
          {/* Close */}
          <button
            onClick={closeLightbox}
            aria-label="Close image viewer"
            style={{
              position: "absolute", top: "1rem", right: "1rem", zIndex: 10,
              background: "rgba(255,255,255,0.1)", border: "none", cursor: "pointer",
              width: "2.75rem", height: "2.75rem", borderRadius: "9999px",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "rgba(255,255,255,0.7)",
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={20} height={20}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>

          {/* Counter */}
          <p style={{
            position: "absolute", top: "1.2rem", left: "1.2rem", zIndex: 10,
            fontFamily: "var(--font-sans)", fontSize: "0.7rem",
            color: "rgba(255,255,255,0.35)", margin: 0,
          }}>
            {lightbox + 1} / {filtered.length}
          </p>

          {/* Prev */}
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous image"
            style={{
              position: "absolute", left: "0.75rem", zIndex: 10,
              background: "rgba(255,255,255,0.1)", border: "none", cursor: "pointer",
              width: "2.75rem", height: "2.75rem", borderRadius: "9999px",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "rgba(255,255,255,0.7)",
            }}
            className="md:left-6"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={18} height={18}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/>
            </svg>
          </button>

          {/* Image */}
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ position: "relative", maxWidth: "72rem", maxHeight: "85vh", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            <Image
              src={filtered[lightbox].src}
              alt={filtered[lightbox].alt}
              width={filtered[lightbox].width}
              height={filtered[lightbox].height}
              style={{ maxWidth: "100%", maxHeight: "85vh", objectFit: "contain" }}
              sizes="100vw"
              priority
            />
          </div>

          {/* Next */}
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next image"
            style={{
              position: "absolute", right: "0.75rem", zIndex: 10,
              background: "rgba(255,255,255,0.1)", border: "none", cursor: "pointer",
              width: "2.75rem", height: "2.75rem", borderRadius: "9999px",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "rgba(255,255,255,0.7)",
            }}
            className="md:right-6"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={18} height={18}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
            </svg>
          </button>

          {/* Caption */}
          <p style={{
            position: "absolute", bottom: "1rem",
            left: "50%", transform: "translateX(-50%)",
            fontFamily: "var(--font-sans)", fontSize: "0.7rem",
            color: "rgba(255,255,255,0.3)", textAlign: "center",
            maxWidth: "36rem", padding: "0 1rem", margin: 0,
          }}>
            {filtered[lightbox].alt}
          </p>
        </div>
      )}

      <style>{`
        .gallery-thumb:hover { transform: scale(1.03); }
      `}</style>
    </div>
  );
}
