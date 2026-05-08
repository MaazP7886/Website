"use client";
import { useEffect, useRef } from "react";

const audiences = [
  {
    title: "Data & Analytics Professionals",
    desc: "Excel/SQL analysts ready to level up to Python, ML, and AI-powered insights.",
  },
  {
    title: "Business & Strategy Professionals",
    desc: "Consultants and PMs who want to speak the language of data and drive decisions.",
  },
  {
    title: "Fresh Graduates & Postgrads",
    desc: "STEM / MBA graduates who want an AI-first career advantage from day one.",
  },
  {
    title: "Career Switchers",
    desc: "Professionals from non-tech fields determined to break into the AI industry.",
  },
];

const companies = [
  "Google", "PhonePe", "Swiggy", "Razorpay", "CRED", "Meesho",
  "Atlassian", "Flipkart", "Juspay", "Zepto", "McKinsey", "BCG",
];

export default function WhoIsThisFor() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".fade-up");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.08 }
    );
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="program"
      style={{
        background: "#000",
        padding: "100px 40px",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>

        {/* Section header */}
        <div className="fade-up" style={{ marginBottom: 72 }}>
          <span className="section-label">WHO IS THIS FOR</span>
          <h2 style={{
            fontSize: "clamp(32px, 5vw, 60px)",
            color: "#fff",
            maxWidth: 640,
            marginBottom: 16,
          }}>
            Built for Ambitious Minds
          </h2>
          <p style={{ maxWidth: 520, fontSize: 17, color: "#777" }}>
            The AIValytics Fellowship is selective — designed for motivated
            individuals who are serious about an AI-powered career.
          </p>
        </div>

        {/* Audience grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 1,
            border: "1px solid #1a1a1a",
            borderRadius: 4,
            overflow: "hidden",
            marginBottom: 80,
          }}
        >
          {audiences.map((item, i) => (
            <div
              key={i}
              className="fade-up"
              style={{
                padding: "40px 36px",
                background: "#0a0a0a",
                borderRight: i % 2 !== 1 ? "1px solid #1a1a1a" : "none",
                borderBottom: i < 2 ? "1px solid #1a1a1a" : "none",
                transition: "background 0.2s",
                transitionDelay: `${i * 60}ms`,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#111")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#0a0a0a")}
            >
              <div style={{
                fontSize: 12,
                fontWeight: 700,
                color: "var(--lime)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 12,
              }}>
                0{i + 1}
              </div>
              <h3 style={{
                fontSize: 20,
                fontWeight: 700,
                color: "#fff",
                marginBottom: 12,
                lineHeight: 1.25,
                fontFamily: "'Inter', sans-serif",
              }}>
                {item.title}
              </h3>
              <p style={{ fontSize: 15, color: "#666", lineHeight: 1.65 }}>{item.desc}</p>
            </div>
          ))}
        </div>


      </div>
    </section>
  );
}
