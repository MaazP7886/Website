"use client";
import { useEffect, useRef, useState } from "react";

/* ────────────────────────── PROGRAMS DATA ────────────────────────── */

const programs = [
  {
    id: "builder",
    tab: "AI BUILDER",
    duration: "30 Days",
    positioning: "Build AI projects from scratch",
    journey: "Beginner → Builder",
    cover: [
      {
        category: "AI Fundamentals",
        items: [
          "What is AI (practical understanding)",
          "How AI tools work (LLMs, prompts, use-cases)",
        ],
      },
      {
        category: "AI Tools Mastery",
        items: [
          "Chat-based AI tools",
          "Image generation tools",
          "No-code AI platforms",
          "Prompt engineering basics",
        ],
      },
      {
        category: "Website & App Building",
        items: [
          "No-code website creation",
          "Landing page development",
          "Basic app building",
        ],
      },
      {
        category: "AI Automation",
        items: [
          "Workflow automation",
          "Task automation using AI tools",
          "Connecting tools together",
        ],
      },
      {
        category: "AI Agent Basics",
        items: [
          "What are AI agents",
          "Simple agent workflows",
          "Real-world use cases",
        ],
      },
      {
        category: "Intro to Advanced Concepts",
        items: ["Basic understanding of RAG", "Basic understanding of MCP"],
      },
    ],
    builds: [
      "AI Chatbot",
      "Landing Page",
      "Automation Workflow",
      "Simple AI Agent",
      "Mini AI System (combined project)",
    ],
    gets: [
      "5+ real-world mini projects",
      "Portfolio-ready work",
      "Certificate of completion",
    ],
    journeySteps: [
      { step: "01", title: "Learn ChatGPT", desc: "Start with AI chat tools — understand prompts, outputs, and use-cases" },
      { step: "02", title: "Create with AI", desc: "Generate images, build websites, and create content with no-code AI tools" },
      { step: "03", title: "Automate Everything", desc: "Connect tools together, build workflows, and automate repetitive tasks" },
      { step: "04", title: "Build AI Agents", desc: "Design and deploy intelligent agents that work autonomously for you" },
    ],
  },
  {
    id: "generalist",
    tab: "AI GENERALIST",
    duration: "3 Months",
    positioning: "Become job-ready in AI",
    journey: "Builder → Professional",
    cover: [
      {
        category: "Advanced AI Concepts",
        items: [
          "Deep dive into LLMs",
          "RAG (Retrieval-Augmented Generation)",
          "MCP (Model Context Protocol basics)",
          "AI system architecture",
        ],
      },
      {
        category: "AI Agents & Systems",
        items: [
          "Multi-step AI agents",
          "Workflow orchestration",
          "Real-world AI system design",
        ],
      },
      {
        category: "APIs & Integrations",
        items: [
          "Working with APIs",
          "Connecting AI with real-world tools",
          "Backend logic (basic level)",
        ],
      },
      {
        category: "Python for AI (Applied)",
        items: [
          "Basics of Python (only what's needed)",
          "Using Python for AI workflows",
          "Automating tasks using code",
        ],
      },
      {
        category: "Deployment",
        items: [
          "Deploying AI applications",
          "Making projects usable in real-world",
        ],
      },
    ],
    builds: [
      "Real client project (identify → build → deliver)",
      "Industry simulations (Infosys, Wipro, TCS, HCL, Deloitte-style rounds)",
      "Aptitude, technical & case-solving assessments",
    ],
    gets: [
      "Real client project experience",
      "Industry simulations",
      "Placement assistance via AIValytics Dashboard",
      "Portfolio + resume",
      "Certificate",
    ],
    journeySteps: [
      { step: "01", title: "Upgrade Your Skills", desc: "Move beyond basic tools — learn Python, APIs, and AI system design" },
      { step: "02", title: "Build with AI Core", desc: "Work with LLMs, RAG, and agents to solve real business problems" },
      { step: "03", title: "Ship Real Projects", desc: "Deliver a client project end-to-end — from problem to production" },
      { step: "04", title: "Get Placed", desc: "Crack industry simulations, ace interviews, land your AI career" },
    ],
    extras: [
      {
        label: "PLACEMENT PREP",
        items: [
          "Communication skills",
          "Group discussions",
          "Mock interviews",
          "LinkedIn profile optimization",
          "Resume building",
        ],
      },
      {
        label: "PLACEMENT SYSTEM",
        items: [
          "AIValytics Placement Dashboard",
          "Performance-based job matching",
          "Monthly job recommendations",
          "Simulation-based evaluation",
        ],
      },
    ],
  },
  {
    id: "fellowship",
    tab: "AI FELLOWSHIP",
    duration: "Leadership Program",
    positioning: "Build products, lead teams, launch real solutions",
    journey: "Professional → Leader",
    cover: [
      {
        category: "Advanced AI Mastery",
        items: [
          "Advanced RAG systems",
          "MCP in depth",
          "AI agents (complex systems)",
          "End-to-end AI architecture",
        ],
      },
      {
        category: "Product Development",
        items: [
          "Problem identification",
          "Solution design",
          "MVP building",
          "Product iteration",
        ],
      },
      {
        category: "Entrepreneurship",
        items: [
          "How to start a business",
          "Market research",
          "Go-to-market strategies",
          "Scaling concepts",
        ],
      },
      {
        category: "Business Frameworks",
        items: [
          "Problem-solution fit",
          "Product-market fit",
          "Growth frameworks",
        ],
      },
      {
        category: "Leadership & Team Mgmt",
        items: ["Leading teams", "Managing execution", "Decision making"],
      },
      {
        category: "CEO & Industry Sessions",
        items: ["10+ guest sessions", "Real founders & operators"],
      },
    ],
    builds: [
      "Lead a team of 5+ members",
      "Build a real product (Problem → MVP → Users → Traction)",
      "Demo Day competition",
    ],
    gets: [
      "Leadership experience",
      "Real product launch",
      "Startup exposure",
      "Networking with founders",
      "Certificate of Fellowship",
    ],
    journeySteps: [
      { step: "01", title: "Master Advanced AI", desc: "Go deep into RAG, MCP, and complex multi-agent AI architectures" },
      { step: "02", title: "Build a Real Product", desc: "Identify a problem, design the solution, and ship an MVP" },
      { step: "03", title: "Lead a Team of 4+", desc: "Manage a team of AI Generalists — run sprints, make decisions, execute" },
      { step: "04", title: "Make Real Money", desc: "Acquire users, show traction, compete on Demo Day for ₹50K+ prizes" },
    ],
    extras: [
      {
        label: "DEMO DAY REWARDS",
        items: [
          "🥇 ₹50,000 — Winner",
          "🥈 ₹25,000 — Runner-up",
          "Best Product · Best Execution · Most Innovative",
        ],
      },
      {
        label: "COLLABORATION MODEL",
        items: [
          "Fellows → Team Leaders",
          "Generalists → Execution Team",
          "Each Fellow manages end-to-end execution",
        ],
      },
    ],
  },
];

/* ────────────────────────── TOOLS / TECH LOGOS ────────────────────────── */

const tools = [
  { name: "ChatGPT", cat: "AI", logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/openai.svg" },
  { name: "Google Gemini", cat: "AI", logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/googlegemini.svg" },
  { name: "Claude", cat: "AI", logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/anthropic.svg" },
  { name: "Midjourney", cat: "Image AI", logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/midjourney.svg" },
  { name: "Python", cat: "Language", logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/python.svg" },
  { name: "LangChain", cat: "AI Framework", logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/langchain.svg" },
  { name: "Zapier", cat: "Automation", logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/zapier.svg" },
  { name: "Make", cat: "Automation", logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/make.svg" },
  { name: "Notion", cat: "Productivity", logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/notion.svg" },
  { name: "Figma", cat: "Design", logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/figma.svg" },
  { name: "Vercel", cat: "Deploy", logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/vercel.svg" },
  { name: "GitHub", cat: "Tools", logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/github.svg" },
  { name: "VS Code", cat: "Editor", logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/visualstudiocode.svg" },
  { name: "Streamlit", cat: "Deploy", logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/streamlit.svg" },
  { name: "FastAPI", cat: "Backend", logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/fastapi.svg" },
  { name: "Hugging Face", cat: "AI", logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/huggingface.svg" },
];

/* ────────────────────────── COMPONENT ────────────────────────── */

export default function Programs() {
  const [activeTab, setActiveTab] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".fade-up");
    if (!els) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) => e.isIntersecting && e.target.classList.add("visible")
        ),
      { threshold: 0.05 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const p = programs[activeTab];

  return (
    <section
      ref={sectionRef}
      id="programs"
      style={{ background: "#000", padding: "100px 40px" }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>

        {/* ────────── SECTION HEADER ────────── */}
        <div className="fade-up" style={{ marginBottom: 72 }}>
          <span className="section-label">OUR PROGRAMS</span>
          <h2
            style={{
              fontSize: "clamp(32px, 5vw, 60px)",
              color: "#fff",
              maxWidth: 640,
              marginBottom: 16,
            }}
          >
            Three Tiers.
            <br />
            One Mission.
          </h2>
          <p style={{ maxWidth: 480, fontSize: 17, color: "#555" }}>
            Choose the program that matches where you are — and where you want
            to go.
          </p>
        </div>

        {/* ────────── PROGRAM SELECTOR TABS ────────── */}
        <div
          className="fade-up"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 1,
            border: "1px solid #1a1a1a",
            borderRadius: "4px 4px 0 0",
            overflow: "hidden",
            marginBottom: 0,
          }}
        >
          {programs.map((prog, i) => (
            <button
              key={prog.id}
              onClick={() => setActiveTab(i)}
              style={{
                padding: "28px 32px",
                border: "none",
                borderRight: i < 2 ? "1px solid #1a1a1a" : "none",
                background: activeTab === i ? "#111" : "#080808",
                cursor: "pointer",
                transition: "background 0.25s",
                textAlign: "left",
                position: "relative",
              }}
              onMouseEnter={(e) => {
                if (activeTab !== i) e.currentTarget.style.background = "#0d0d0d";
              }}
              onMouseLeave={(e) => {
                if (activeTab !== i) e.currentTarget.style.background = "#080808";
              }}
            >
              {/* Active indicator bar */}
              {activeTab === i && (
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 3,
                    background: "var(--lime)",
                  }}
                />
              )}
              <p
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: activeTab === i ? "var(--lime)" : "#555",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  marginBottom: 6,
                }}
              >
                {prog.duration}
              </p>
              <p
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: activeTab === i ? "#fff" : "#666",
                  fontFamily: "'Inter', sans-serif",
                  letterSpacing: "-0.01em",
                }}
              >
                {prog.tab}
              </p>
            </button>
          ))}
        </div>

        {/* ────────── POSITIONING BANNER ────────── */}
        <div
          className="fade-up"
          style={{
            padding: "32px 40px",
            background: "#0a0a0a",
            border: "1px solid #1a1a1a",
            borderTop: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 20,
          }}
        >
          <div>
            <p
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: "var(--lime)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              {p.journey}
            </p>
            <h3
              style={{
                fontSize: "clamp(22px, 3vw, 34px)",
                fontWeight: 800,
                color: "#fff",
                fontFamily: "'Inter', sans-serif",
                letterSpacing: "-0.02em",
              }}
            >
              {p.positioning}
            </h3>
          </div>
          <a
            href="https://app.aivalytics.in"
            className="btn-lime"
            style={{ fontSize: 14, padding: "14px 28px" }}
          >
            Apply Now →
          </a>
        </div>

        {/* ────────── YOUR JOURNEY ROADMAP ────────── */}
        <div
          className="fade-up"
          style={{
            border: "1px solid #1a1a1a",
            borderTop: "none",
            background: "#060606",
            padding: "48px 40px",
          }}
        >
          <p
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: "#fff",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              marginBottom: 36,
            }}
          >
            Your Journey
          </p>

          {/* Timeline */}
          <div style={{ position: "relative" }}>
            {/* Horizontal line */}
            <div
              style={{
                position: "absolute",
                top: 20,
                left: 20,
                right: 20,
                height: 2,
                background: "linear-gradient(to right, var(--lime), #333)",
                zIndex: 0,
              }}
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: `repeat(${p.journeySteps.length}, 1fr)`,
                gap: 0,
                position: "relative",
                zIndex: 1,
              }}
            >
              {p.journeySteps.map((js: { step: string; title: string; desc: string }, idx: number) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: idx === 0 ? "flex-start" : idx === p.journeySteps.length - 1 ? "flex-end" : "center",
                    textAlign: idx === 0 ? "left" : idx === p.journeySteps.length - 1 ? "right" : "center",
                  }}
                >
                  {/* Node circle */}
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      background: idx === p.journeySteps.length - 1 ? "var(--lime)" : "#111",
                      border: `2px solid ${idx === p.journeySteps.length - 1 ? "var(--lime)" : "#333"}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 13,
                      fontWeight: 800,
                      color: idx === p.journeySteps.length - 1 ? "#000" : "var(--lime)",
                      fontFamily: "'Inter', sans-serif",
                      marginBottom: 16,
                      boxShadow: idx === p.journeySteps.length - 1 ? "0 0 20px rgba(184,239,67,0.3)" : "none",
                    }}
                  >
                    {js.step}
                  </div>
                  <p
                    style={{
                      fontSize: 15,
                      fontWeight: 700,
                      color: "#fff",
                      marginBottom: 6,
                      fontFamily: "'Inter', sans-serif",
                      lineHeight: 1.3,
                    }}
                  >
                    {js.title}
                  </p>
                  <p
                    style={{
                      fontSize: 13,
                      color: "#555",
                      lineHeight: 1.5,
                      maxWidth: 220,
                    }}
                  >
                    {js.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ────────── CURRICULUM GRID ────────── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 1,
            border: "1px solid #1a1a1a",
            borderTop: "none",
            overflow: "hidden",
          }}
        >
          {p.cover.map((cat, i) => (
            <div
              key={`${p.id}-${i}`}
              className="fade-up"
              style={{
                padding: "36px 32px",
                background: "#080808",
                borderRight: i % 3 !== 2 ? "1px solid #1a1a1a" : "none",
                borderBottom: "1px solid #1a1a1a",
                transition: "background 0.2s",
                transitionDelay: `${(i % 3) * 50}ms`,
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#111")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#080808")
              }
            >
              <p
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "var(--lime)",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  marginBottom: 14,
                }}
              >
                {cat.category}
              </p>
              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {cat.items.map((item, j) => (
                  <li
                    key={j}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 10,
                      fontSize: 14,
                      color: "#666",
                    }}
                  >
                    <div
                      style={{
                        width: 5,
                        height: 5,
                        borderRadius: "50%",
                        background: "var(--lime)",
                        marginTop: 8,
                        flexShrink: 0,
                      }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ────────── BOTTOM: BUILDS + GETS + EXTRAS ────────── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: p.extras ? "1fr 1fr 1fr" : "1fr 1fr",
            gap: 1,
            border: "1px solid #1a1a1a",
            borderTop: "none",
            borderRadius: "0 0 4px 4px",
            overflow: "hidden",
          }}
        >
          {/* What Students Build */}
          <div
            className="fade-up"
            style={{
              padding: "40px 36px",
              background: "#080808",
              borderRight: "1px solid #1a1a1a",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "#111")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "#080808")
            }
          >
            <p
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: "#fff",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: 24,
              }}
            >
              What Students Build
            </p>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              {p.builds.map((b, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 14,
                  }}
                >
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: "50%",
                      background: "var(--lime)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 12,
                      fontWeight: 800,
                      color: "#000",
                      flexShrink: 0,
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <span
                    style={{
                      fontSize: 15,
                      color: "#999",
                      fontWeight: 500,
                      lineHeight: 1.5,
                      paddingTop: 5,
                    }}
                  >
                    {b}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* What Students Get */}
          <div
            className="fade-up"
            style={{
              padding: "40px 36px",
              background: "#080808",
              borderRight: p.extras ? "1px solid #1a1a1a" : "none",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "#111")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "#080808")
            }
          >
            <p
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: "#fff",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: 24,
              }}
            >
              What Students Get
            </p>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              {p.gets.map((g, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    style={{ flexShrink: 0 }}
                  >
                    <circle cx="9" cy="9" r="9" fill="var(--lime)" />
                    <path
                      d="M5.5 9l2.5 2.5 4.5-4.5"
                      stroke="#000"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    style={{ fontSize: 15, color: "#999", fontWeight: 500 }}
                  >
                    {g}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Extras (only for Generalist & Fellowship) */}
          {p.extras && (
            <div
              className="fade-up"
              style={{
                padding: "40px 36px",
                background: "#080808",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#111")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#080808")
              }
            >
              {p.extras.map((extra, i) => (
                <div
                  key={i}
                  style={{
                    marginBottom:
                      i < (p.extras?.length ?? 0) - 1 ? 28 : 0,
                  }}
                >
                  <p
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      color: "var(--lime)",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      marginBottom: 14,
                    }}
                  >
                    {extra.label}
                  </p>
                  <ul
                    style={{
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                    }}
                  >
                    {extra.items.map((item, j) => (
                      <li
                        key={j}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 10,
                          fontSize: 14,
                          color: "#666",
                        }}
                      >
                        <div
                          style={{
                            width: 5,
                            height: 5,
                            borderRadius: "50%",
                            background: "var(--lime)",
                            marginTop: 8,
                            flexShrink: 0,
                          }}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ────────── TOOLS & TECHNOLOGIES SECTION ────────── */}
        <div className="fade-up" style={{ marginTop: 80, marginBottom: 24 }}>
          <span className="section-label">HANDS-ON WITH REAL TOOLS</span>
          <h2
            style={{
              fontSize: "clamp(28px, 4vw, 48px)",
              color: "#fff",
              marginBottom: 16,
            }}
          >
            Master the Tools of the Trade
          </h2>
          <p style={{ maxWidth: 500, fontSize: 16, color: "#555", marginBottom: 40 }}>
            From AI platforms to deployment — you'll work with the same tools
            used by top companies and builders worldwide.
          </p>
        </div>

        <div
          className="fade-up"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
            gap: 1,
            border: "1px solid #1a1a1a",
            borderRadius: 4,
            overflow: "hidden",
          }}
        >
          {tools.map((tool, i) => (
            <div
              key={i}
              className="fade-up"
              style={{
                padding: "28px 24px",
                background: "#080808",
                borderRight: "1px solid #1a1a1a",
                borderBottom: "1px solid #1a1a1a",
                transition: "background 0.2s",
                transitionDelay: `${(i % 4) * 40}ms`,
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: 14,
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#111")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#080808")
              }
            >
              {/* Logo */}
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  background: "#1a1a1a",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 6,
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={tool.logo}
                  alt={tool.name}
                  width={22}
                  height={22}
                  style={{
                    filter: "brightness(0) invert(1)",
                    opacity: 0.85,
                  }}
                />
              </div>
              <div>
                <p
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: "var(--lime)",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginBottom: 4,
                  }}
                >
                  {tool.cat}
                </p>
                <p
                  style={{
                    fontSize: 16,
                    fontWeight: 600,
                    color: "#fff",
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  {tool.name}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
