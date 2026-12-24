import { ArrowUpRight, BookOpen, Download, FileText } from "lucide-react";
import { RESEARCH_PAPER } from "@/data/portfolio";

export default function ResearchSection() {
  return (
    <section
      id="research"
      className="border-b border-[var(--border)] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--accent)]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--accent)]">
                Published Research
              </span>
            </div>
            <h2 className="font-serif text-4xl font-light tracking-tight text-[var(--text)] sm:text-5xl lg:text-6xl">
              Peer-Reviewed{" "}
              <em className="italic font-light text-[var(--accent)]">
                Publication
              </em>
            </h2>
          </div>
          <span className="break-all font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
            ISSN {RESEARCH_PAPER.issn} · DOI {RESEARCH_PAPER.doi}
          </span>
        </div>

        {/* Dedicated Editorial Publication Card */}
        <article className="relative border border-[var(--border)] bg-[var(--bg-surface)] p-6 editorial-shadow sm:p-10 lg:p-14">
          {/* Top-left subtle gold corner bracket */}
          <div
            className="pointer-events-none absolute -top-px -left-px h-12 w-12 border-t-2 border-l-2 border-[var(--accent)]"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 border border-[var(--accent)] bg-[var(--accent)]/10 px-3 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
                  <BookOpen className="h-3 w-3" />
                  {RESEARCH_PAPER.role}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[var(--text-secondary)]">
                  {RESEARCH_PAPER.badge}
                </span>
              </div>

              <h3 className="mt-6 font-serif text-3xl font-normal leading-tight text-[var(--text)] sm:text-4xl">
                {RESEARCH_PAPER.title}
              </h3>

              <p className="mt-4 font-serif text-lg italic text-[var(--accent)]">
                {RESEARCH_PAPER.journal} — {RESEARCH_PAPER.volume}
              </p>

              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                {RESEARCH_PAPER.publishedDate} · {RESEARCH_PAPER.timeline}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                <strong className="font-semibold text-[var(--text)]">
                  Authors:
                </strong>{" "}
                {RESEARCH_PAPER.authors} ({RESEARCH_PAPER.department}).
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-[var(--border)] pt-6">
                {RESEARCH_PAPER.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                  >
                    <span className="mt-0.5 font-mono text-[10px] text-[var(--accent)]">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Direct Links */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={RESEARCH_PAPER.articleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[var(--text)] bg-[var(--text)] px-5 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--bg)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#0B0C0E]"
                >
                  Read Article
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <a
                  href={RESEARCH_PAPER.localPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--bg)] px-5 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Open Local PDF
                </a>

                <a
                  href={RESEARCH_PAPER.pdfDownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[var(--border)] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Journal PDF
                </a>
              </div>
            </div>

            {/* Right 4 columns: Paper Telemetry */}
            <div className="flex flex-col justify-between gap-px border border-[var(--border)] bg-[var(--border)] lg:col-span-4">
              {RESEARCH_PAPER.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex flex-1 flex-col justify-center bg-[var(--bg)] p-6"
                >
                  <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-[var(--text-secondary)]">
                    {metric.label}
                  </span>
                  <span className="mt-1.5 font-serif text-2xl font-light text-[var(--text)]">
                    {metric.value}
                  </span>
                </div>
              ))}
              <div className="bg-[var(--bg-elevated)] p-6">
                <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-[var(--accent)]">
                  Proposed Architecture
                </span>
                <p className="mt-1 font-serif text-xl italic text-[var(--text)]">
                  {RESEARCH_PAPER.modelName}
                </p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                  CNN + ViT → CRM → TFLite
                </p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
