import type { Metadata } from "next";
import { Crimson_Pro, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const crimsonPro = Crimson_Pro({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  variable: "--font-crimson-pro",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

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
    <html
      lang="en"
      className={`${crimsonPro.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
