"use client";

import { useState } from "react";
import { ArrowUpRight, Clock, Github, Images, Layers, Play } from "lucide-react";
import {
  ARCHIVE_PROJECTS,
  ENABLE_GITHUB_LINKS,
  PROFILE,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import ProjectVisual from "./ProjectVisual";
import ProjectModal from "./ProjectModal";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "AI & ML",
  "Full-Stack",
  "Backend",
  "Mobile",
];

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filtered =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(selectedCategory));

  return (
    <section
      id="projects"
      className="border-b border-[var(--border)] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Header + Filter Tabs */}
        <div className="flex flex-col justify-between gap-8 border-b border-[var(--border)] pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--accent)]" />
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--accent)]">
                <Layers className="h-3 w-3" strokeWidth={1.8} />
                Selected Works · 01 — 08
              </span>
            </div>
            <h2 className="font-serif text-4xl font-light tracking-tight text-[var(--text)] sm:text-5xl lg:text-6xl">
              Featured{" "}
              <em className="italic font-light text-[var(--accent)]">
                Projects
              </em>
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-5"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer border-b pb-1.5 font-mono text-[10px] uppercase tracking-[0.24em] transition-colors duration-300 ${
                    active
                      ? "border-[var(--accent)] text-[var(--accent)]"
                      : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text)]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-column staggered editorial grid */}
        <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-20 md:grid-cols-2 lg:gap-x-16">
          {filtered.map((project, idx) => (
            <article
              key={project.id}
              className={`group relative ${
                idx % 2 === 1 ? "md:mt-24" : ""
              }`}
            >
              {/* Visual frame clickable to open case-study lightbox */}
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                className="block w-full cursor-pointer text-left focus:outline-none"
                aria-label={`Open ${project.title} case study`}
              >
                <ProjectVisual project={project} />
              </button>

              {/* Content below image */}
              <div className="mt-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent)]">
                      {project.categoryLabel}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="mt-2 cursor-pointer text-left font-serif text-2xl font-normal tracking-tight text-[var(--text)] transition-colors duration-300 group-hover:text-[var(--accent)] sm:text-[1.9rem]"
                    >
                      {project.title}
                    </button>
                  </div>

                  {/* Action Icons */}
                  <div className="flex shrink-0 items-center gap-2 pt-1">
                    {project.media.some((m) => m.type === "video") && (
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        aria-label={`Watch ${project.title} video demo`}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center border border-[var(--border)] text-[var(--text-secondary)] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <Play className="h-3.5 w-3.5" />
                      </button>
                    )}
                    {project.media.some((m) => m.type === "image") && (
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        aria-label={`Inspect ${project.title} screenshots`}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center border border-[var(--border)] text-[var(--text-secondary)] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <Images className="h-3.5 w-3.5" />
                      </button>
                    )}
                    {ENABLE_GITHUB_LINKS && project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="flex h-8 w-8 items-center justify-center border border-[var(--border)] text-[var(--text-secondary)] transition-colors duration-300 group-hover:border-[var(--accent)]/40 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <Github className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live website`}
                        className="flex h-8 w-8 items-center justify-center border border-[var(--border)] text-[var(--text-secondary)] transition-colors duration-300 group-hover:border-[var(--accent)]/40 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.summary}
                </p>

                {/* Render Free-Tier Wake-up Notice for personal live apps */}
                {project.renderFreeTier && (
                  <div className="mt-4 flex items-center gap-2 border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-3 py-2">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                      Render free tier — initial load may take 30–60s to wake up.
                    </span>
                  </div>
                )}

                {/* Tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.slice(0, 5).map((tag) => (
                    <span
                      key={tag}
                      className="border border-[var(--border)] px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-widest text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Case Study Trigger */}
                <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="cursor-pointer font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--text)] transition-colors duration-300 hover:text-[var(--accent)]"
                  >
                    {project.media.some((m) => m.type === "video")
                      ? "Watch Video & Details →"
                      : project.media.length > 0
                      ? `Inspect ${project.media.length} Screens & Details →`
                      : "Read Case Study →"}
                  </button>
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--accent)]">
                    {project.statusBadge}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Additional Archive Row */}
        <div className="mt-24 border-t border-[var(--border)] pt-12">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--accent)]">
                Additional Builds
              </p>
              <h3 className="mt-1 font-serif text-2xl font-light text-[var(--text)] sm:text-3xl">
                {ENABLE_GITHUB_LINKS
                  ? "More from the GitHub Archive"
                  : "More Project Highlights"}
              </h3>
            </div>
            {ENABLE_GITHUB_LINKS && (
              <a
                href={PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
              >
                All Repositories
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <div className="grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-2">
            {ARCHIVE_PROJECTS.map((item) =>
              ENABLE_GITHUB_LINKS ? (
                <a
                  key={item.title}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between bg-[var(--bg)] p-8 transition-colors duration-300 hover:bg-[var(--bg-surface)]"
                >
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-[var(--accent)]">
                      {item.category}
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-4">
                      <h4 className="font-serif text-2xl font-normal text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                        {item.title}
                      </h4>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  </div>
                </a>
              ) : (
                <div
                  key={item.title}
                  className="flex flex-col justify-between bg-[var(--bg)] p-8"
                >
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-[var(--accent)]">
                      {item.category}
                    </p>
                    <h4 className="mt-2 font-serif text-2xl font-normal text-[var(--text)]">
                      {item.title}
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
