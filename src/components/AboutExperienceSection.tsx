import {
  ArrowUpRight,
  Briefcase,
  Building2,
  GraduationCap,
  Shield,
  Sparkles,
  User,
} from "lucide-react";
import { EDUCATION, EXPERIENCES, PROFILE } from "@/data/portfolio";

const EXP_ICONS: Record<string, typeof Briefcase> = {
  neurosoft: Shield,
  skymcm: Building2,
  venura: Sparkles,
};

export default function AboutExperienceSection() {
  return (
    <>
      {/* About & Editorial Metrics Band */}
      <section
        id="about"
        className="border-b border-[var(--border)] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[var(--accent)]" />
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--accent)]">
                  <User className="h-3 w-3" strokeWidth={1.8} />
                  Editorial Profile
                </span>
              </div>
              <h2 className="mt-4 font-serif text-4xl font-light tracking-tight text-[var(--text)] sm:text-5xl">
                Precision across{" "}
                <em className="italic font-light text-[var(--accent)]">
                  code, AI &amp; security
                </em>
                .
              </h2>
            </div>

            <div className="lg:col-span-8">
              <p className="text-lg font-light leading-relaxed text-[var(--text)] sm:text-xl">
                {PROFILE.bio}
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {PROFILE.targetRoles.map((role) => (
                  <span
                    key={role}
                    className="border border-[var(--border)] px-3 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 4-column hairline metrics strip */}
          <div className="mt-16 grid grid-cols-2 gap-px border border-[var(--border)] bg-[var(--border)] lg:grid-cols-4">
            {PROFILE.stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-[var(--bg)] p-6 transition-colors duration-300 hover:bg-[var(--bg-surface)] sm:p-8"
              >
                <p className="font-serif text-4xl font-light text-[var(--accent)] sm:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Freelance Availability Editorial Strip */}
          <div className="mt-px flex flex-col items-start justify-between gap-6 border border-t-0 border-[var(--border)] bg-[var(--bg-surface)] p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
                  {PROFILE.freelance.label}
                </span>
              </div>
              <p className="mt-2 font-serif text-2xl font-light text-[var(--text)]">
                {PROFILE.freelance.headline}
              </p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {PROFILE.freelance.description}
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 border border-[var(--text)] bg-[var(--text)] px-5 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--bg)] transition-colors duration-300 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#0B0C0E] sm:w-auto"
            >
              Hire for a Project
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Experience & Education Ledger */}
      <section
        id="experience"
        className="border-b border-[var(--border)] py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-[var(--accent)]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--accent)]">
                  Roles &amp; Contributions
                </span>
              </div>
              <h2 className="font-serif text-4xl font-light tracking-tight text-[var(--text)] sm:text-5xl lg:text-6xl">
                Experience &amp;{" "}
                <em className="italic font-light text-[var(--accent)]">
                  Education
                </em>
              </h2>
            </div>
          </div>

          {/* Hairline Experience Rows */}
          <div className="border-t border-[var(--border)]">
            {EXPERIENCES.map((exp) => {
              const ExpIcon = EXP_ICONS[exp.id] || Briefcase;
              return (
              <div
                key={exp.id}
                className="grid grid-cols-1 gap-6 border-b border-[var(--border)] py-10 lg:grid-cols-12 lg:gap-10 lg:py-12"
              >
                {/* Left metadata */}
                <div className="lg:col-span-4">
                  <span className="inline-flex items-center gap-1.5 border border-[var(--border)] px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
                    <ExpIcon className="h-3 w-3" strokeWidth={1.8} />
                    {exp.tag}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-normal text-[var(--text)] sm:text-3xl">
                    {exp.organizationUrl ? (
                      <a
                        href={exp.organizationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 transition-colors hover:text-[var(--accent)]"
                      >
                        {exp.organization}
                        <ArrowUpRight className="h-4 w-4 text-[var(--text-secondary)] transition-colors group-hover:text-[var(--accent)]" />
                      </a>
                    ) : (
                      exp.organization
                    )}
                  </h3>
                  {(exp.period || exp.location) && (
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                      {[exp.period, exp.location].filter(Boolean).join(" · ")}
                    </p>
                  )}
                </div>

                {/* Right description */}
                <div className="lg:col-span-8">
                  <h4 className="font-serif text-xl font-semibold text-[var(--text)]">
                    {exp.role}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {exp.summary}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {exp.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              );
            })}

            {/* Education Row */}
            <div className="grid grid-cols-1 gap-6 border-b border-[var(--border)] py-10 lg:grid-cols-12 lg:gap-10 lg:py-12">
              <div className="lg:col-span-4">
                <span className="inline-flex items-center gap-1.5 border border-[var(--border)] px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
                  <GraduationCap className="h-3 w-3" />
                  EDUCATION
                </span>
                <h3 className="mt-4 font-serif text-2xl font-normal text-[var(--text)] sm:text-3xl">
                  NITRA Technical Campus
                </h3>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                  {EDUCATION.period} · AKTU, UP
                </p>
              </div>

              <div className="lg:col-span-8">
                <h4 className="font-serif text-xl font-semibold text-[var(--text)]">
                  {EDUCATION.degree}
                </h4>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">
                  {EDUCATION.institution}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {EDUCATION.coursework.map((course) => (
                    <span
                      key={course}
                      className="border border-[var(--border)] px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--text-secondary)]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
