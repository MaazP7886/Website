"use client";
import { useState, useEffect } from "react";
import { CheckCircle2 } from "lucide-react";

export default function StickyBottomBar() {
  const [timeLeft, setTimeLeft] = useState({
    days: "05",
    hours: "12",
    minutes: "45",
    seconds: "00",
  });

  // Mock countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let s = parseInt(prev.seconds) - 1;
        let m = parseInt(prev.minutes);
        let h = parseInt(prev.hours);
        let d = parseInt(prev.days);

        if (s < 0) { s = 59; m -= 1; }
        if (m < 0) { m = 59; h -= 1; }
        if (h < 0) { h = 23; d -= 1; }
        if (d < 0) return { days: "00", hours: "00", minutes: "00", seconds: "00" };

        return {
          days: d.toString().padStart(2, "0"),
          hours: h.toString().padStart(2, "0"),
          minutes: m.toString().padStart(2, "0"),
          seconds: s.toString().padStart(2, "0"),
        };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="sticky-bar">
      <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <CheckCircle2 color="var(--lime)" size={20} />
          <span className="sticky-bar-text" style={{ fontSize: 16, fontWeight: 600, color: "#fff", fontFamily: "'Inter', sans-serif" }}>
            Next Cohort Starts Soon
          </span>
        </div>
        
        {/* Timer */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 13, color: "#999", textTransform: "uppercase", letterSpacing: "0.1em", marginRight: 8 }} className="sticky-bar-text">
            Closes in:
          </span>
          {[
            { label: "d", value: timeLeft.days },
            { label: "h", value: timeLeft.hours },
            { label: "m", value: timeLeft.minutes },
            { label: "s", value: timeLeft.seconds },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "baseline", gap: 2 }}>
              <span style={{
                background: "#1a1a1a",
                padding: "4px 8px",
                borderRadius: 3,
                fontSize: 16,
                fontWeight: 700,
                color: "var(--lime)",
                fontFamily: "monospace",
              }}>
                {item.value}
              </span>
              <span style={{ fontSize: 13, color: "#666", fontWeight: 600 }}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      <a href="https://app.aivalytics.in/sign-up" className="btn-lime" style={{ padding: "10px 24px", fontSize: 14 }}>
        Apply Now →
      </a>
    </div>
  );
}
