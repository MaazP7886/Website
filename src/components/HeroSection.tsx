"use client";
import { useEffect, useRef } from "react";

const stats = [
  { value: "500+", label: "Fellows Placed" },
  { value: "94%", label: "Placement Rate" },
  { value: "₹18L", label: "Avg. Package" },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".fade-up");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      style={{
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        padding: "0 0 80px",
      }}
    >
      {/* Full-bleed background image */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url('/hero-bg.png')",
          backgroundSize: "cover",
          backgroundPosition: "center top",
          filter: "brightness(0.45) contrast(1.1)",
          transform: "scale(1.02)",
        }}
      />

      {/* Dark gradient overlay - bottom */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0.92) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Content container */}
      <div
        style={{
          position: "relative",
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 40px",
          width: "100%",
        }}
      >
        {/* Main heading */}
        <h1
          className="fade-up"
          style={{
            fontSize: "clamp(20px, 4vw, 58px)",
            fontWeight: 500,
            color: "#fff",
            lineHeight: 1.05,
            letterSpacing: "-0.04em",
            maxWidth: 760,
            marginBottom: 20,
            transitionDelay: "0ms",
          }}
        >
          Turn Your Curiosity
          <br />
          Into an AI Career
        </h1>

        {/* Subheading */}
        <p
          className="fade-up"
          style={{
            fontSize: "clamp(15px, 1.8vw, 18px)",
            maxWidth: 520,
            color: "rgba(255,255,255,0.65)",
            lineHeight: 1.65,
            marginBottom: 56,
            transitionDelay: "80ms",
          }}
        >
          India's most rigorious AI programs. Master AI tools, Python,
          data analytics & product building through real-world projects 
          and an elite alumni network.
        </p>

        {/* CTA row */}
        <div
          className="fade-up"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            flexWrap: "wrap",
            marginBottom: 40,
            transitionDelay: "160ms",
          }}
        >
          <a href="www.aivalytics.com" id="hero-apply-btn" className="btn-lime" style={{ fontSize: 14, padding: "16px 32px" }}>
            Explore Programs
          </a>
          <div style={{ display: "flex", gap: 22, flexWrap: "wrap" }}>
            <div>
              <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", display: "block", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 2 }}>Start Date</span>
              <span style={{ fontSize: 15, color: "#fff", fontWeight: 600 }}>May 2025</span>
            </div>
            <div style={{ borderLeft: "1px solid rgba(255,255,255,0.15)", paddingLeft: 32 }}>
              <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", display: "block", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 2 }}>Mode</span>
              <span style={{ fontSize: 15, color: "#fff", fontWeight: 600 }}>Online, Live</span>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div
          className="fade-up"
          style={{
            display: "flex",
            gap: 0,
            flexWrap: "wrap",
            transitionDelay: "240ms",
            marginBottom: 140, // Adjust this value to move the stats up or down
          }}
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              style={{
                paddingRight: 48,
                paddingLeft: i > 0 ? 48 : 0,
                borderLeft: i > 0 ? "1px solid rgba(255,255,255,0.15)" : "none",
              }}
            >
              <p style={{
                fontSize: "clamp(18px, 4vw, 34px)",
                fontWeight: 500,
                color: "#fff",
                lineHeight: 1,
                marginBottom:4,
                fontFamily: "'Inter', sans-serif",
                letterSpacing: "-0.03em",
              }}>
                {stat.value}
              </p>
              <p style={{
                fontSize: 13,
                color: "rgba(255,255,255,0.45)",
                fontWeight: 400,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
              }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
