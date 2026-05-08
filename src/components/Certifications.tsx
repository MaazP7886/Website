"use client";
import { useEffect, useRef } from "react";

const certs = [
  {
    title: "AIValytics Fellow Certificate",
    desc: "Issued upon successful completion of all 6 months, capstone project, and peer evaluations.",
    highlights: ["Blockchain-verified", "Globally recognized", "LinkedIn badge"],
  },
  {
    title: "Partner Specialization Certs",
    desc: "Earn specialization certificates from our industry partners in ML, NLP, and AI product development.",
    highlights: ["Google Cloud ML cert", "AWS AI Practitioner", "Databricks prep"],
  },
  {
    title: "Project Portfolio Badge",
    desc: "Each of your 6 capstone projects earns a verifiable digital badge showcasing the skills demonstrated.",
    highlights: ["Sharable on GitHub", "Embedded in resume", "QR-verified by employers"],
  },
];

const faqs = [
  {
    q: "Do I need prior coding experience?",
    a: "No. Month 1 starts from absolute zero — Python syntax, data types, and basic programming logic. By month 2 you'll be writing production-quality code."
  },
  {
    q: "Is this full-time or part-time?",
    a: "Part-time. We require 15–20 hours per week. Sessions are held evenings and weekends so you can study while working."
  },
  {
    q: "What if I don't get placed after completing the fellowship?",
    a: "If you complete all 6 months, submit your capstone, attend all placement events, and don't land a role within 90 days — we refund 100% of your fee. No conditions."
  },
  {
    q: "How is this different from YouTube / Udemy courses?",
    a: "Active vs. passive. You'll build real projects reviewed by senior practitioners, get personalized 1-on-1 mentorship, and join a selective cohort of 40 peers pushing each other. There is no comparison."
  },
  {
    q: "What is the fee?",
    a: "The program fee is ₹1.5L (with EMI options). Apply to get an exact quote — we offer need-based scholarships and income share agreements for eligible candidates."
  },
  {
    q: "Will I get a certificate?",
    a: "Yes. You'll receive a blockchain-verified AIValytics Fellow certificate, plus industry partner certifications in cloud ML (Google/AWS) and individual project badges."
  },
];

export default function Certifications() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".fade-up");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.06 }
    );
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Certifications */}
      <section
        ref={sectionRef}
        id="certifications"
        style={{ background: "#000", padding: "100px 40px" }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="fade-up" style={{ marginBottom: 72 }}>
            <span className="section-label">CERTIFICATIONS</span>
            <h2 style={{ fontSize: "clamp(32px, 5vw, 60px)", color: "#fff", maxWidth: 600 }}>
              Credentials That Open Doors
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 1,
              border: "1px solid #1a1a1a",
              borderRadius: 4,
              overflow: "hidden",
            }}
          >
            {certs.map((cert, i) => (
              <div
                key={i}
                className="fade-up"
                style={{
                  padding: "48px 40px",
                  background: "#080808",
                  borderRight: i < 2 ? "1px solid #1a1a1a" : "none",
                  transition: "background 0.2s",
                  transitionDelay: `${i * 60}ms`,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#111")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#080808")}
              >
                <h3 style={{
                  fontSize: 22,
                  fontWeight: 700,
                  color: "#fff",
                  marginBottom: 14,
                  lineHeight: 1.25,
                  fontFamily: "'Inter', sans-serif",
                }}>
                  {cert.title}
                </h3>
                <p style={{ fontSize: 15, color: "#555", lineHeight: 1.65, marginBottom: 28 }}>{cert.desc}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {cert.highlights.map((h, j) => (
                    <div key={j} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{
                        width: 20, height: 20,
                        borderRadius: "50%",
                        background: "var(--lime)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}>
                        <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                          <path d="M1 4l2.5 2.5L9 1" stroke="#000" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <span style={{ fontSize: 14, color: "#aaa", fontWeight: 500 }}>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ background: "#F5F5F5", padding: "100px 40px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div className="fade-up" style={{ marginBottom: 64, textAlign: "center" }}>
            <span className="section-label" style={{ color: "#888" }}>FAQ</span>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", color: "#000" }}>
              Common Questions
            </h2>
          </div>
          <div style={{ borderTop: "1px solid #ddd" }}>
            {faqs.map((faq, i) => (
              <FaqItem key={i} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useToggle(false);

  return (
    <div style={{ borderBottom: "1px solid #ddd" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%",
          background: "none",
          border: "none",
          color: "#000",
          fontFamily: "'Inter', sans-serif",
          fontSize: 17,
          fontWeight: 600,
          textAlign: "left",
          padding: "24px 0",
          cursor: "pointer",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 20,
        }}
      >
        {q}
        <span style={{
          width: 28,
          height: 28,
          borderRadius: "50%",
          border: "1px solid #ccc",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          fontSize: 18,
          fontWeight: 300,
          color: "#555",
          transition: "transform 0.2s",
          transform: open ? "rotate(45deg)" : "none",
        }}>
          +
        </span>
      </button>
      {open && (
        <p style={{ fontSize: 15, color: "#666", paddingBottom: 24, lineHeight: 1.7 }}>
          {a}
        </p>
      )}
    </div>
  );
}

function useToggle(initial: boolean): [boolean, (v: boolean) => void] {
  const { useState } = require("react");
  return useState(initial);
}
