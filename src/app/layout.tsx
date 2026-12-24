import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prabhat Maurya — Software Developer, Applied AI & Security Engineer",
  description:
    "Modern editorial developer portfolio of Prabhat Maurya — Python/Django & Full-Stack Engineer, Applied AI Systems Builder, Software Security Engineer, and JIEEE Published Researcher.",
  keywords: [
    "Prabhat Maurya",
    "Software Developer",
    "Python Django Developer",
    "Next.js Full-Stack Developer",
    "Applied AI Engineer",
    "LangGraph",
    "VShield AI",
    "JalFlow RO",
    "Software Security Engineer",
    "JIEEE Published Researcher",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,300;0,400;0,600;1,300;1,400&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
