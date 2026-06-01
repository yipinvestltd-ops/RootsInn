"use client";
import { useState } from "react";

interface FAQItem { id: number; question: string; answer: string; }
interface Props { items: FAQItem[]; limit?: number; }

export default function FAQAccordion({ items, limit }: Props) {
  const [open, setOpen] = useState<number | null>(null);
  const list = limit ? items.slice(0, limit) : items;

  return (
    <div style={{ borderTop: "1px solid rgba(28,25,23,0.1)" }}>
      {list.map(item => (
        <div key={item.id} style={{ borderBottom: "1px solid rgba(28,25,23,0.1)" }}>
          <button
            onClick={() => setOpen(open === item.id ? null : item.id)}
            aria-expanded={open === item.id}
            style={{
              width: "100%", display: "flex", alignItems: "flex-start",
              justifyContent: "space-between", gap: "1rem",
              padding: "1.25rem 0", textAlign: "left",
              background: "none", border: "none", cursor: "pointer",
            }}>
            <span style={{
              fontFamily: "var(--font-sans)", fontSize: "0.875rem", fontWeight: 500,
              color: open === item.id ? "#7C2D2D" : "#1C1917",
              lineHeight: 1.5, transition: "color 0.2s ease",
            }}>
              {item.question}
            </span>
            <span style={{
              flexShrink: 0, width: "1.25rem", height: "1.25rem",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "rgba(28,25,23,0.4)",
              transform: open === item.id ? "rotate(45deg)" : "none",
              transition: "transform 0.2s ease",
            }}>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} width={14} height={14}>
                <path strokeLinecap="round" d="M8 2v12M2 8h12"/>
              </svg>
            </span>
          </button>
          <div style={{
            overflow: "hidden",
            maxHeight: open === item.id ? "20rem" : "0",
            transition: "max-height 0.3s ease",
          }}>
            <p style={{
              fontFamily: "var(--font-sans)", fontSize: "0.875rem", fontWeight: 400,
              color: "rgba(28,25,23,0.6)", lineHeight: 1.8,
              paddingBottom: "1.25rem", paddingRight: "2rem", margin: 0,
            }}>
              {item.answer}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
