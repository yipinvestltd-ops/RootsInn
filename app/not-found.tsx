import Link from "next/link";
import { WHATSAPP_URL } from "@/lib/constants";

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#F7F2EA",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <p
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "6rem",
          fontWeight: 600,
          color: "rgba(28,25,23,0.08)",
          lineHeight: 1,
          marginBottom: "0",
        }}
      >
        404
      </p>
      <h1
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
          fontWeight: 600,
          color: "#1C1917",
          lineHeight: 1.15,
          marginTop: "-1.5rem",
          marginBottom: "1rem",
        }}
      >
        Page not found
      </h1>
      <p
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "0.9rem",
          color: "rgba(28,25,23,0.55)",
          maxWidth: "28rem",
          lineHeight: 1.75,
          marginBottom: "2.5rem",
        }}
      >
        This page doesn't exist. You might have followed an old link, or typed
        the address incorrectly.
      </p>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
        <Link
          href="/"
          className="btn-primary"
          style={{ padding: "0.9rem 2rem", fontSize: "0.75rem" }}
        >
          Back to Home
        </Link>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline"
          style={{ padding: "0.9rem 2rem", fontSize: "0.75rem" }}
        >
          Contact Us
        </a>
      </div>
    </div>
  );
}
