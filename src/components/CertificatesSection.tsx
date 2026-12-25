"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Award, BadgeCheck, Maximize2, Trophy, X } from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATE_GALLERY,
  CERTIFICATIONS,
  type CertificateItem,
} from "@/data/portfolio";

export default function CertificatesSection() {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(
    null
  );
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!selectedCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedCert]);

  return (
    <section
      id="credentials"
      className="border-b border-[var(--border)] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--accent)]" />
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--accent)]">
                <Trophy className="h-3 w-3" strokeWidth={1.8} />
                Honors &amp; Verification
              </span>
            </div>
            <h2 className="font-serif text-4xl font-light tracking-tight text-[var(--text)] sm:text-5xl lg:text-6xl">
              Achievements &amp;{" "}
              <em className="italic font-light text-[var(--accent)]">
                Credentials
              </em>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
            National hackathon podium finishes, algorithmic honors, NPTEL
            credentials, and conference presentations.
          </p>
        </div>

        {/* Achievements 3-col hairline cards */}
        <div className="grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-3">
          {ACHIEVEMENTS.map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between bg-[var(--bg)] p-8 lg:p-10"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-3xl font-light text-[var(--accent)]">
                  {item.rank}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[var(--text-secondary)]">
                  {item.year}
                </span>
              </div>
              <div className="mt-8">
                <h3 className="font-serif text-xl font-normal text-[var(--text)]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Upright Verified Certificate Gallery */}
        <div className="mt-20">
          <div className="mb-8 flex items-center gap-3">
            <Award className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.6} />
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--text-secondary)]">
              Verified Certificate Scans — Click to Inspect
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
            {CERTIFICATE_GALLERY.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => setSelectedCert(cert)}
                className="group cursor-pointer text-left focus:outline-none"
              >
                <div className="relative aspect-[4/3] overflow-hidden border border-[var(--border)] bg-[var(--bg-elevated)]">
                  <Image
                    src={cert.imageSrc}
                    alt={cert.title}
                    fill
                    className="object-cover opacity-90 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center border border-white/25 bg-black/60 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </div>
                </div>
                <div className="mt-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[var(--accent)]">
                    {cert.date}
                  </p>
                  <h4 className="mt-1 font-serif text-xl text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                    {cert.title}
                  </h4>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {cert.issuer}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Certifications Ledger */}
        <div className="mt-20 border-t border-[var(--border)] pt-12">
          <p className="mb-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--accent)]">
            <BadgeCheck className="h-3.5 w-3.5" strokeWidth={1.8} />
            Certifications &amp; Coursework Credentials
          </p>
          <div className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
            {CERTIFICATIONS.map((c) => (
              <div
                key={c.name}
                className="flex items-center justify-between border-b border-[var(--border)] py-4"
              >
                <div>
                  <p className="text-sm font-medium text-[var(--text)]">
                    {c.name}
                  </p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                    {c.issuer}
                  </p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
                  {c.year}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certificate Lightbox via Portal so it always centers on viewport */}
      {selectedCert &&
        mounted &&
        createPortal(
          <div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title}
            onClick={() => setSelectedCert(null)}
          >
            <div
              className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden border border-[#303139] bg-[#0B0C0E]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[#303139] px-5 py-4 sm:px-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#D4AF37]">
                    {selectedCert.date}
                    {selectedCert.refCode ? ` · ${selectedCert.refCode}` : ""}
                  </p>
                  <h4 className="font-serif text-xl text-[#F3F1EC] sm:text-2xl">
                    {selectedCert.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border border-[#D4AF37]/60 bg-[#121418] text-[#F3F1EC] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0C0E]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="overflow-y-auto p-4 sm:p-6">
                <div className="relative aspect-[4/3] max-h-[65vh] w-full bg-[#111317]">
                  <Image
                    src={selectedCert.imageSrc}
                    alt={selectedCert.title}
                    fill
                    className="object-contain"
                    sizes="(max-width: 1024px) 100vw, 900px"
                  />
                </div>
                <p className="mt-4 text-xs text-[#A6A6A6]">
                  {selectedCert.detail}
                </p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
