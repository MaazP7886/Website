"use client";
import { Globe, Rss, Share2 } from "lucide-react";

const links = {
  Program: ["About", "Curriculum", "Outcomes", "Mentors", "FAQ"],
  Company: ["Blog", "Careers", "Partners", "Press"],
  Legal: ["Privacy Policy", "Terms of Service", "Refund Policy"],
};

export default function Footer() {
  return (
    <footer
      style={{
        background: "#000",
        borderTop: "1px solid #1a1a1a",
        padding: "80px 40px 100px", /* Extra bottom padding for sticky bar */
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 48,
          marginBottom: 64,
        }}
      >
        {/* Brand */}
        <div style={{ paddingRight: 40 }}>
          <a href="#" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
            <span style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 22,
              fontWeight: 800,
              color: "#fff",
              letterSpacing: "-0.03em",
            }}>
              AIValytics
            </span>
          </a>
          <p
            style={{
              fontSize: 14,
              lineHeight: 1.7,
              marginBottom: 24,
              color: "#666",
            }}
          >
            India's most rigorous AI fellowship. Turning curious professionals
            into AI leaders since 2023.
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            {[
              { icon: <Share2 size={16} />, href: "#" },
              { icon: <Globe size={16} />, href: "#" },
              { icon: <Rss size={16} />, href: "#" },
            ].map((s, i) => (
              <a
                key={i}
                href={s.href}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 3,
                  background: "#0a0a0a",
                  border: "1px solid #1a1a1a",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#666",
                  transition: "background 0.2s, color 0.2s, border-color 0.2s",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "#fff";
                  (e.currentTarget as HTMLElement).style.background = "#1a1a1a";
                  (e.currentTarget as HTMLElement).style.borderColor = "#333";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "#666";
                  (e.currentTarget as HTMLElement).style.background = "#0a0a0a";
                  (e.currentTarget as HTMLElement).style.borderColor = "#1a1a1a";
                }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {Object.entries(links).map(([section, items]) => (
          <div key={section}>
            <p
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#999",
                marginBottom: 20,
              }}
            >
              {section}
            </p>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 14 }}>
              {items.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    style={{
                      fontSize: 15,
                      color: "#666",
                      textDecoration: "none",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) =>
                      ((e.target as HTMLElement).style.color = "#fff")
                    }
                    onMouseLeave={(e) =>
                      ((e.target as HTMLElement).style.color = "#666")
                    }
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div
        style={{
          borderTop: "1px solid #1a1a1a",
          paddingTop: 32,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 16,
          maxWidth: 1280,
          margin: "0 auto",
        }}
      >
        <p style={{ fontSize: 13, color: "#666" }}>
          © {new Date().getFullYear()} AIValytics Pvt. Ltd. All rights reserved.
        </p>
        <p style={{ fontSize: 13, color: "#666", display: "flex", alignItems: "center", gap: 6 }}>
          Made with care in India <span style={{ color: "var(--lime)" }}>●</span>
        </p>
      </div>
    </footer>
  );
}
