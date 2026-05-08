import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AIValytics Fellowship — Where AI Meets Career",
  description:
    "Join India's most rigorous AI fellowship program. Master data analytics, machine learning, and AI tools through live mentorship, real projects, and a supportive cohort.",
  keywords: [
    "AI fellowship",
    "data analytics program",
    "machine learning course",
    "AI career India",
    "AIValytics",
  ],
  openGraph: {
    title: "AIValytics Fellowship",
    description:
      "India's most rigorous AI fellowship. Live mentorship, real projects, guaranteed outcomes.",
    type: "website",
    url: "https://aivalytics.in",
  },
  twitter: {
    card: "summary_large_image",
    title: "AIValytics Fellowship",
    description:
      "Join the AI fellowship that transforms analysts into industry leaders.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
