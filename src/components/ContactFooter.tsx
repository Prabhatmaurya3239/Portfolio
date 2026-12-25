"use client";

import { useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  ENABLE_GITHUB_LINKS,
  ENABLE_RESUME_DOWNLOAD,
  PROFILE,
  SHOW_PERSONAL_CONTACT,
} from "@/data/portfolio";

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = PROFILE.social.email;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      className="border-t border-[#303139] bg-[#0B0C0E] text-[#F3F1EC] pt-24 pb-12 lg:pt-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 border-b border-[#303139] pb-16 sm:pb-20 lg:grid-cols-12 lg:gap-12">
          {/* Left: High-impact 7xl serif headline */}
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-[#D4AF37]" />
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.26em] text-[#D4AF37]">
                <Mail className="h-3 w-3" strokeWidth={1.8} />
                Collaboration
              </span>
            </div>

            <h2 className="font-serif text-4xl font-light leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
              Let&apos;s build something{" "}
              <em className="font-serif italic font-light text-[#D4AF37]">
                extraordinary
              </em>
              .
            </h2>

            {SHOW_PERSONAL_CONTACT ? (
              <>
                <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                  <a
                    href={PROFILE.social.email}
                    className="inline-flex items-center justify-center gap-2 break-all border border-[#D4AF37] bg-[#D4AF37] px-5 py-3.5 text-center font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0B0C0E] transition-opacity hover:opacity-90 sm:px-6 sm:tracking-[0.2em]"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0" />
                    {PROFILE.email}
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 border border-[#303139] px-5 py-3.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#A6A6A6] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#D4AF37]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy Email
                      </>
                    )}
                  </button>
                </div>

                <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A6A6A6]">
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="h-3 w-3 text-[#D4AF37]" />
                    {PROFILE.phone}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3 w-3 text-[#D4AF37]" />
                    {PROFILE.location}
                  </span>
                </p>
              </>
            ) : (
              <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A6A6A6]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3 w-3 text-[#D4AF37]" />
                  {PROFILE.location}
                </span>
              </p>
            )}

            {/* Freelance Availability Card */}
            <div className="mt-10 max-w-xl border border-[#303139] bg-[#121418] p-5">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
                <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#D4AF37]">
                  {PROFILE.freelance.label}
                </span>
              </div>
              <p className="mt-2 font-serif text-xl text-[#F3F1EC]">
                {PROFILE.freelance.headline}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A6A6A6]">
                {PROFILE.freelance.description}
              </p>
            </div>
          </div>

          {/* Right: Two-column link list */}
          <div className="grid grid-cols-2 gap-10 lg:col-span-5 lg:justify-self-end lg:pt-10">
            <div>
              <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.26em] text-[#D4AF37]">
                Resources
              </p>
              <ul className="space-y-3.5">
                <li>
                  {ENABLE_GITHUB_LINKS ? (
                    <a
                      href={PROFILE.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-sm text-[#A6A6A6] transition-colors hover:text-[#F3F1EC]"
                    >
                      <Github className="h-3.5 w-3.5 text-[#D4AF37]" />
                      GitHub
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D4AF37]" />
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="inline-flex cursor-not-allowed items-center gap-2 text-sm text-[#66615A]"
                    >
                      <Github className="h-3.5 w-3.5 opacity-50" />
                      GitHub (Disabled)
                    </span>
                  )}
                </li>
                {SHOW_PERSONAL_CONTACT && (
                  <li>
                    <a
                      href={PROFILE.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-sm text-[#A6A6A6] transition-colors hover:text-[#F3F1EC]"
                    >
                      <Linkedin className="h-3.5 w-3.5 text-[#D4AF37]" />
                      LinkedIn
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D4AF37]" />
                    </a>
                  </li>
                )}
                <li>
                  {ENABLE_RESUME_DOWNLOAD ? (
                    <a
                      href={PROFILE.resumeUrl}
                      download="Prabhat_Maurya_Resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-sm text-[#A6A6A6] transition-colors hover:text-[#F3F1EC]"
                    >
                      <Download className="h-3.5 w-3.5 text-[#D4AF37]" />
                      Download Resume
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D4AF37]" />
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="inline-flex cursor-not-allowed items-center gap-2 text-sm text-[#66615A]"
                    >
                      <Download className="h-3.5 w-3.5 opacity-50" />
                      Resume (Disabled)
                    </span>
                  )}
                </li>
              </ul>
            </div>

            <div>
              <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.26em] text-[#D4AF37]">
                Index
              </p>
              <ul className="space-y-3.5">
                {[
                  { label: "About", href: "#about" },
                  { label: "Experience", href: "#experience" },
                  { label: "Research", href: "#research" },
                  { label: "Projects", href: "#projects" },
                  { label: "Skills", href: "#skills" },
                  { label: "Credentials", href: "#credentials" },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-[#A6A6A6] transition-colors hover:text-[#F3F1EC]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar: Copyright + circular Back to Top */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A6A6A6]">
              © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
            </p>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#66615A]">
              Modern Editorial System · Built with Next.js &amp; Tailwind CSS
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#303139] text-[#F3F1EC] transition-colors duration-300 hover:border-[#D4AF37] hover:text-[#D4AF37]"
          >
            <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
