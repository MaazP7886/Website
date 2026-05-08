"use client";
import { useEffect, useRef } from "react";

const programFeatures = [
  {
    title: "Live Cohort Learning",
    desc: "Real-time sessions 4x per week with India's top AI practitioners. No recorded lectures — you ask, you interact, you build.",
    label: "LEARNING FORMAT",
  },
  {
    title: "1-on-1 Mentorship",
    desc: "Dedicated mentor matched to your background and career goal for personalized guidance throughout all 6 months.",
    label: "GUIDANCE",
  },
  {
    title: "Industry Projects",
    desc: "Solve real business problems for actual companies. Ship work that matters and builds a portfolio that speaks louder than any certificate.",
    label: "REAL WORK",
  },
  {
    title: "Placement Guarantee",
    desc: "If you complete all milestones and don't get placed within 90 days, we refund your fee. No asterisks. No conditions.",
    label: "OUR PROMISE",
  },
  {
    title: "Community-First",
    desc: "A tight-knit cohort of 40 peers who push each other. Study groups, peer reviews, and lifetime bonds with India's AI leaders.",
    label: "NETWORK",
  },
  {
    title: "Hands-On > Theory",
    desc: "80% of every session is building, debugging, and shipping real solutions. Theory only when absolutely necessary.",
    label: "APPROACH",
  },
];

export default function Differentiators() {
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
    <section
      ref={sectionRef}
      style={{
        background: "#000",
        padding: "100px 40px",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>

        <div className="fade-up" style={{ marginBottom: 72 }}>
          <span className="section-label">WHY AIVALYTICS</span>
          <h2 style={{
            fontSize: "clamp(32px, 5vw, 60px)",
            color: "#fff",
            maxWidth: 600,
          }}>
            What Makes Us Different
          </h2>
        </div>

        {/* Outskill-style feature bento grid */}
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
          {programFeatures.map((item, i) => (
            <div
              key={i}
              className="fade-up"
              style={{
                padding: "44px 40px",
                background: "#080808",
                borderRight: i % 3 !== 2 ? "1px solid #1a1a1a" : "none",
                borderBottom: i < 3 ? "1px solid #1a1a1a" : "none",
                transition: "background 0.2s",
                transitionDelay: `${(i % 3) * 50}ms`,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#111")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#080808")}
            >
              <p style={{
                fontSize: 11,
                fontWeight: 700,
                color: "var(--lime)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 16,
              }}>
                {item.label}
              </p>
              <h3 style={{
                fontSize: 22,
                fontWeight: 700,
                color: "#fff",
                marginBottom: 14,
                lineHeight: 1.2,
                fontFamily: "'Inter', sans-serif",
              }}>
                {item.title}
              </h3>
              <p style={{ fontSize: 15, color: "#666", lineHeight: 1.65 }}>{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA strip */}
        <div className="fade-up" style={{
          marginTop: 48,
          padding: "36px 40px",
          border: "1px solid #1a1a1a",
          borderRadius: 4,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
          flexWrap: "wrap",
          background: "#080808",
        }}>
          <div>
            <p style={{ fontSize: 22, fontWeight: 700, color: "#fff", marginBottom: 4, fontFamily: "'Inter', sans-serif" }}>
              Ready to build a real AI career?
            </p>
            <p style={{ fontSize: 15, color: "#555" }}>Cohort 4 — Limited to 40 seats</p>
          </div>
          <a href="https://app.aivalytics.in" className="btn-lime" style={{ fontSize: 15 }}>
            Apply Now →
          </a>
        </div>
      </div>
    </section>
  );
}
