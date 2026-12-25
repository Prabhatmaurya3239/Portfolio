"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Github,
  X,
} from "lucide-react";
import { ENABLE_GITHUB_LINKS, type ProjectItem } from "@/data/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setActiveIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && project.media.length > 1) {
        setActiveIndex((prev) => (prev + 1) % project.media.length);
      }
      if (e.key === "ArrowLeft" && project.media.length > 1) {
        setActiveIndex(
          (prev) => (prev - 1 + project.media.length) % project.media.length
        );
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!project || !mounted) return null;

  const activeMedia = project.media[activeIndex];

  return createPortal(
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] editorial-shadow"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-[var(--border)] px-6 py-5 sm:px-8">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--accent)]">
              {project.index} · {project.categoryLabel}
            </p>
            <h3 className="mt-1 font-serif text-2xl font-normal sm:text-3xl">
              {project.title}
            </h3>
            <p className="text-sm text-[var(--text-secondary)]">
              {project.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-[var(--border)] text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
          {/* Media Stage (Images or Video) */}
          {activeMedia && (
            <div className="mb-8">
              <div className="relative overflow-hidden border border-[var(--border)] bg-[var(--bg-elevated)]">
                {activeMedia.type === "video" ? (
                  <video
                    key={activeMedia.src}
                    src={activeMedia.src}
                    controls
                    preload="metadata"
                    className="aspect-video w-full bg-black object-contain"
                  >
                    Your browser does not support video playback.
                  </video>
                ) : activeMedia.aspect === "portrait" ? (
                  <div className="flex justify-center bg-[var(--bg-elevated)] py-6">
                    <div className="relative h-[440px] aspect-[9/19] overflow-hidden rounded-xl border border-[var(--border)] bg-[#0B0C0E] shadow-xl sm:h-[480px]">
                      <Image
                        src={activeMedia.src}
                        alt={activeMedia.caption}
                        fill
                        className="object-cover object-top"
                        sizes="280px"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="relative aspect-[16/9] w-full bg-[#0B0C0E]">
                    <Image
                      src={activeMedia.src}
                      alt={activeMedia.caption}
                      fill
                      className="object-contain"
                      sizes="(max-width: 1024px) 100vw, 850px"
                    />
                  </div>
                )}

                {project.media.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (prev) =>
                            (prev - 1 + project.media.length) %
                            project.media.length
                        )
                      }
                      aria-label="Previous screenshot"
                      className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center border border-[var(--border)] bg-[var(--bg)]/90 text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (prev) => (prev + 1) % project.media.length
                        )
                      }
                      aria-label="Next screenshot"
                      className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center border border-[var(--border)] bg-[var(--bg)]/90 text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>

              <div className="mt-3 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <p className="text-xs text-[var(--text-secondary)]">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
                    {activeMedia.label}:
                  </span>{" "}
                  {activeMedia.caption}
                </p>
                {project.media.length > 1 && (
                  <span className="shrink-0 font-mono text-[10px] tracking-[0.2em] text-[var(--text-secondary)]">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(project.media.length).padStart(2, "0")}
                  </span>
                )}
              </div>

              {/* Gallery tabs */}
              {project.media.length > 1 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.media.map((item, idx) => (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`cursor-pointer border px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] transition-colors ${
                        idx === activeIndex
                          ? "border-[var(--accent)] bg-[var(--accent)] text-[#0B0C0E]"
                          : "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text)]"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Metrics strip */}
          <div className="mb-8 grid grid-cols-3 gap-px border border-[var(--border)] bg-[var(--border)]">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="bg-[var(--bg-surface)] p-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                  {metric.label}
                </p>
                <p className="mt-1 font-serif text-lg text-[var(--text)] sm:text-xl">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>

          <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
            {project.summary}
          </p>

          <div className="mt-6">
            <h4 className="mb-3 font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--accent)]">
              Key Engineering Highlights
            </h4>
            <ul className="space-y-2.5 border-t border-[var(--border)] pt-4">
              {project.highlights.map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                >
                  <span className="mt-1 font-mono text-[10px] text-[var(--accent)]">
                    0{idx + 1}
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="border border-[var(--border)] px-3 py-1 font-mono text-[9px] font-semibold uppercase tracking-widest text-[var(--text-secondary)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Render Free-Tier Notice inside Modal */}
        {project.renderFreeTier && (
          <div className="flex items-center gap-2.5 border-t border-[var(--accent)]/40 bg-[var(--accent-soft)] px-6 py-2.5 sm:px-8">
            <Clock className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--text)]">
              Personal live demo hosted on Render free tier — cold start may take ~30–60 seconds.
            </p>
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] bg-[var(--bg-surface)] px-6 py-4 sm:px-8">
          <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[var(--text-secondary)]">
            Status: <span className="text-[var(--accent)]">{project.statusBadge}</span>
          </span>
          <div className="flex flex-wrap items-center gap-3">
            {ENABLE_GITHUB_LINKS && project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[var(--border)] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Github className="h-3.5 w-3.5" />
                Source Code
              </a>
            ) : project.githubUrl ? (
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="inline-flex cursor-not-allowed items-center gap-2 border border-[var(--border)] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-secondary)] opacity-50"
              >
                <Github className="h-3.5 w-3.5" />
                Source Link Disabled
              </button>
            ) : null}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[var(--accent)] bg-[var(--accent)] px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0B0C0E] transition-opacity hover:opacity-90"
              >
                {project.statusTone === "soon"
                  ? `Preview Domain (${project.liveLabel})`
                  : project.liveLabel || "Live Demo"}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
