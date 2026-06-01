"use client";
import { useState } from "react";
import { WHATSAPP_NUMBER } from "@/lib/constants";

const roomOptions = [
  "Double Deluxe Bedroom ($30/night)",
  "Double Twin Bedroom ($35/night)",
  "One-Bedroom Apartment ($40/night)",
  "Two-Bedroom Apartment ($55/night)",
  "Not sure yet — need advice",
];

export default function InquiryForm() {
  const [form, setForm] = useState({ name:"", email:"", phone:"", room:"", checkin:"", checkout:"", message:"" });
  const change = (e: React.ChangeEvent<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      "Hello Roots Inn, I'd like to enquire about a booking.",
      form.name     && `Name: ${form.name}`,
      form.room     && `Room: ${form.room}`,
      (form.checkin && form.checkout) && `Dates: ${form.checkin} to ${form.checkout}`,
      form.phone    && `Phone: ${form.phone}`,
      form.email    && `Email: ${form.email}`,
      form.message  && `Notes: ${form.message}`,
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const field: React.CSSProperties = {
    width: "100%", backgroundColor: "#F7F2EA",
    border: "1px solid rgba(28,25,23,0.15)",
    fontFamily: "var(--font-sans)", fontSize: "0.875rem", color: "#1C1917",
    padding: "0.8rem 1rem",
    outline: "none", transition: "border-color 0.2s ease",
    appearance: "none" as const,
  };
  const label: React.CSSProperties = {
    display: "block", fontFamily: "var(--font-sans)", fontSize: "0.65rem", fontWeight: 600,
    letterSpacing: "0.16em", textTransform: "uppercase" as const, color: "rgba(28,25,23,0.45)",
    marginBottom: "0.4rem",
  };

  return (
    <form onSubmit={submit} noValidate>
      <div style={{ display: "grid", gap: "1.25rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}
          className="sm:grid-cols-2">
          <div>
            <label htmlFor="name" style={label}>Full Name *</label>
            <input id="name" name="name" type="text" required autoComplete="name"
              placeholder="Your name" value={form.name} onChange={change} style={field} />
          </div>
          <div>
            <label htmlFor="email" style={label}>Email *</label>
            <input id="email" name="email" type="email" required autoComplete="email"
              placeholder="you@email.com" value={form.email} onChange={change} style={field} />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}
          className="sm:grid-cols-2">
          <div>
            <label htmlFor="phone" style={label}>Phone</label>
            <input id="phone" name="phone" type="tel" autoComplete="tel"
              placeholder="+250 ..." value={form.phone} onChange={change} style={field} />
          </div>
          <div>
            <label htmlFor="room" style={label}>Room Type</label>
            <select id="room" name="room" value={form.room} onChange={change}
              style={{ ...field, cursor: "pointer" }}>
              <option value="">Select a room</option>
              {roomOptions.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}
          className="sm:grid-cols-2">
          <div>
            <label htmlFor="checkin" style={label}>Check-in *</label>
            <input id="checkin" name="checkin" type="date" required
              value={form.checkin} onChange={change} style={field} />
          </div>
          <div>
            <label htmlFor="checkout" style={label}>Check-out *</label>
            <input id="checkout" name="checkout" type="date" required
              value={form.checkout} onChange={change} style={field} />
          </div>
        </div>

        <div>
          <label htmlFor="message" style={label}>Anything else?</label>
          <textarea id="message" name="message" rows={4}
            placeholder="Special requests, arrival time, group size..."
            value={form.message} onChange={change}
            style={{ ...field, resize: "none" as const }} />
        </div>

        <button type="submit" className="btn-primary"
          style={{ width: "100%", padding: "1.1rem", fontSize: "0.75rem" }}>
          Send Inquiry via WhatsApp
        </button>
        <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.72rem", color: "rgba(28,25,23,0.35)", textAlign: "center", margin: 0 }}>
          Opens WhatsApp with your details pre-filled. We reply within the hour.
        </p>
      </div>
    </form>
  );
}
