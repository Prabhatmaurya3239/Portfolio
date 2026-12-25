"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Code2,
  Cpu,
  Download,
  Mail,
  Menu,
  User,
  X,
} from "lucide-react";
import { ENABLE_RESUME_DOWNLOAD, PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "About", href: "#about", icon: User },
  { label: "Experience", href: "#experience", icon: Briefcase },
  { label: "Research", href: "#research", icon: BookOpen },
  { label: "Projects", href: "#projects", icon: Code2 },
  { label: "Skills", href: "#skills", icon: Cpu },
  { label: "Credentials", href: "#credentials", icon: Award },
  { label: "Contact", href: "#contact", icon: Mail },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-20 border-b backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? "border-[var(--border)] bg-[var(--nav-bg)] editorial-shadow"
          : "border-[var(--border)]/60 bg-[var(--nav-bg)]"
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-6 lg:px-10">
        {/* Left: Serif Monogram + 1px divider + Mono Label */}
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-3 sm:gap-4 focus:outline-none"
          aria-label="Prabhat Maurya Home"
        >
          <span className="font-serif text-2xl font-semibold tracking-tight text-[var(--text)] transition-colors duration-300 group-hover:text-[var(--accent)]">
            {PROFILE.monogram}
          </span>
          <span className="h-5 w-px bg-[var(--border)]" aria-hidden="true" />
          <span className="font-mono text-[10px] font-medium tracking-[0.26em] text-[var(--text-secondary)] uppercase">
            {PROFILE.roleBadge}
          </span>
        </a>

        {/* Center: Desktop Nav Links */}
        <nav
          className="hidden items-center gap-5 xl:gap-7 lg:flex"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--text-secondary)] transition-colors duration-300 hover:text-[var(--accent)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Resume Button (temporarily disabled) + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          {ENABLE_RESUME_DOWNLOAD ? (
            <a
              href={PROFILE.resumeUrl}
              download="Prabhat_Maurya_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 border border-[var(--text)] bg-[var(--text)] px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--bg)] transition-colors duration-300 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#0B0C0E] sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.8} />
              Resume
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              title="Resume download temporarily disabled"
              className="hidden cursor-not-allowed items-center gap-2 border border-[var(--border)] bg-transparent px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--text-secondary)] opacity-50 sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.8} />
              Resume
            </button>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[var(--border)] text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {menuOpen && (
        <div className="border-b border-[var(--border)] bg-[var(--bg)] px-5 py-6 editorial-shadow lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between border-b border-[var(--border)]/60 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.6} />
                    {link.label}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
                </a>
              );
            })}
            {ENABLE_RESUME_DOWNLOAD ? (
              <a
                href={PROFILE.resumeUrl}
                download="Prabhat_Maurya_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-2 border border-[var(--text)] bg-[var(--text)] px-4 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--bg)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#0B0C0E]"
              >
                <Download className="h-3.5 w-3.5" />
                Download Resume
              </a>
            ) : (
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="mt-4 inline-flex cursor-not-allowed items-center justify-center gap-2 border border-[var(--border)] px-4 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--text-secondary)] opacity-50"
              >
                <Download className="h-3.5 w-3.5" />
                Resume Disabled
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
