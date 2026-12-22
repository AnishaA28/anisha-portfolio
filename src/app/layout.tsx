
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anisha | QA Engineer & Python Developer",
  description:
    "Explore Anisha's professional portfolio featuring Python, Django, Reflex, Software Testing, API Testing, Playwright and AI-powered Video Editing using Google Flow, CapCut and Canva.",
  keywords: [
    "Anisha",
    "QA Engineer",
    "Python Developer",
    "Django",
    "Reflex",
    "API Testing",
    "Manual Testing",
    "Playwright",
    "AI-Powered Video Editing"
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
