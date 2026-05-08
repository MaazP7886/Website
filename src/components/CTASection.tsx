"use client";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section
      style={{
        background: "#000",
        padding: "100px 40px 160px",
        position: "relative",
        overflow: "hidden",
        textAlign: "center",
      }}
    >
      {/* Subtle lime glow */}
      <div aria-hidden style={{
        position: "absolute",
        bottom: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: 600,
        height: 300,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(184,239,67,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ position: "relative", maxWidth: 720, margin: "0 auto" }}>

        <p style={{
          fontSize: 11,
          fontWeight: 700,
          color: "var(--lime)",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          marginBottom: 20,
        }}>
          Cohort 4 — Limited to 40 Seats
        </p>

        <h2 style={{
          fontSize: "clamp(36px, 6vw, 72px)",
          fontWeight: 800,
          color: "#fff",
          lineHeight: 1.05,
          letterSpacing: "-0.04em",
          marginBottom: 20,
          fontFamily: "'Inter', sans-serif",
        }}>
          Ready to Build Your
          <br />
          AI Career?
        </h2>

        <p style={{
          fontSize: 18,
          color: "#555",
          maxWidth: 480,
          margin: "0 auto 48px",
          lineHeight: 1.7,
        }}>
          Join the next cohort of AIValytics Fellows. Applications close when
          seats fill — no extensions.
        </p>

        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", marginBottom: 40 }}>
          <a
            href="https://app.aivalytics.in/sign-up"
            id="cta-apply-btn"
            className="btn-lime"
            style={{ fontSize: 16, padding: "18px 40px" }}
          >
            Apply for Cohort 4
            <ArrowRight size={18} />
          </a>
        </div>

        {/* Email capture */}
        {!submitted ? (
          <form
            onSubmit={handleSubmit}
            style={{
              display: "flex",
              gap: 0,
              maxWidth: 480,
              margin: "0 auto 32px",
              border: "1px solid #1a1a1a",
              borderRadius: 3,
              overflow: "hidden",
            }}
          >
            <input
              type="email"
              id="cta-email-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email for program details"
              required
              style={{
                flex: 1,
                padding: "14px 20px",
                background: "#0a0a0a",
                border: "none",
                color: "#fff",
                fontSize: 14,
                outline: "none",
                fontFamily: "'Inter', sans-serif",
              }}
            />
            <button
              type="submit"
              style={{
                padding: "14px 24px",
                background: "var(--lime)",
                border: "none",
                color: "#000",
                fontSize: 14,
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "'Inter', sans-serif",
                flexShrink: 0,
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--lime-hover)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--lime)")}
            >
              Subscribe
            </button>
          </form>
        ) : (
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            padding: "14px 28px",
            maxWidth: 480,
            margin: "0 auto 32px",
            color: "var(--lime)",
            fontSize: 15,
            fontWeight: 600,
          }}>
            ✓ We'll be in touch at {email}
          </div>
        )}

        <div style={{ display: "flex", gap: 32, justifyContent: "center", flexWrap: "wrap" }}>
          {["✓ No spam, ever", "✓ 90-day placement guarantee", "✓ EMI options available"].map((t, i) => (
            <span key={i} style={{ fontSize: 14, color: "#444", fontWeight: 500 }}>{t}</span>
          ))}
        </div>

      </div>
    </section>
  );
}
