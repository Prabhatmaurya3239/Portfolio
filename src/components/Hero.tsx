import {
  ArrowDownRight,
  ArrowUpRight,
  FileText,
  Mail,
  MapPin,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { PROFILE, RESEARCH_PAPER } from "@/data/portfolio";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--border)] pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      {/* 40px radial-gradient dot pattern */}
      <div
        className="hero-dot-pattern pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left 8 Columns */}
          <div className="min-w-0 lg:col-span-8">
            <div className="animate-fade-up mb-6 flex flex-wrap items-center gap-3 sm:mb-8 sm:gap-4">
              <span className="h-px w-8 bg-[var(--accent)] sm:w-10" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--accent)]">
                <MapPin className="h-3 w-3 shrink-0" strokeWidth={1.8} />
                {PROFILE.name} — {PROFILE.location}
              </span>
            </div>

            <h1 className="animate-fade-up delay-100 font-serif text-[2.6rem] font-light leading-[1.04] tracking-[-0.02em] text-[var(--text)] sm:text-6xl md:text-7xl lg:text-[5.25rem] xl:text-[6.2rem]">
              Engineering{" "}
              <em className="font-serif italic font-light text-[var(--accent)]">
                intelligent
              </em>{" "}
              systems &amp;{" "}
              <em className="font-serif italic font-light text-[var(--accent)]">
                resilient
              </em>{" "}
              software.
            </h1>

            <p className="animate-fade-up delay-200 mt-6 max-w-[24rem] text-[15px] leading-relaxed text-[var(--text-secondary)] sm:mt-8">
              Python/Django backend architect, Next.js &amp; mobile full-stack
              builder, applied AI researcher, and security-minded engineer
              shipping public production platforms and personal builds.
            </p>

            <div className="animate-fade-up delay-300 mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2.5 border border-[var(--text)] bg-[var(--text)] px-6 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--bg)] transition-colors duration-300 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#0B0C0E]"
              >
                Explore Projects
                <ArrowDownRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={RESEARCH_PAPER.articleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[var(--border)] bg-[var(--bg)] px-6 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--text)] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <FileText className="h-3.5 w-3.5" />
                Read Research
                <ArrowUpRight className="h-3 w-3" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-2 py-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--text-secondary)] underline decoration-[var(--border)] underline-offset-8 transition-colors duration-300 hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
              >
                <Mail className="h-3.5 w-3.5" />
                Contact Me
              </a>
            </div>
          </div>

          {/* Right 4 Columns: Decorative code-snippet window */}
          <div className="animate-fade-up delay-400 flex flex-col items-center px-4 sm:px-0 lg:col-span-4 lg:items-end">
            <div className="relative w-full max-w-[19rem] sm:max-w-[20rem]">
              {/* L-shaped gold accent bracket bottom-left */}
              <div
                className="pointer-events-none absolute -bottom-3 -left-3 h-20 w-20 border-b-2 border-l-2 border-[var(--accent)] sm:-bottom-4 sm:-left-4 sm:h-24 sm:w-24"
                aria-hidden="true"
              />

              <div className="relative flex min-h-[23rem] w-full flex-col justify-between border border-[var(--border)] bg-[var(--bg-surface)] p-5 editorial-shadow sm:h-96 sm:p-6">
                {/* Window top bar */}
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                    <span className="h-2 w-2 rounded-full bg-[var(--border)]" />
                    <span className="h-2 w-2 rounded-full bg-[var(--border)]" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                    <Terminal className="h-3 w-3 text-[var(--accent)]" />
                    prabhat.profile.ts
                  </span>
                </div>

                {/* Code snippet body */}
                <pre className="my-4 flex-1 overflow-hidden font-mono text-[11px] leading-[1.85] text-[var(--text-secondary)]">
                  <code>
                    <span className="text-[var(--accent)]">const</span>{" "}
                    <span className="text-[var(--text)]">engineer</span> = {"{\n"}
                    {"  "}focus: [
                    {"\n"}
                    {"    "}
                    <span className="text-[var(--text)]">&quot;Python / Django&quot;</span>,
                    {"\n"}
                    {"    "}
                    <span className="text-[var(--text)]">&quot;Next.js / RN&quot;</span>,
                    {"\n"}
                    {"    "}
                    <span className="text-[var(--text)]">&quot;LangGraph AI&quot;</span>,
                    {"\n"}
                    {"    "}
                    <span className="text-[var(--text)]">&quot;App Security&quot;</span>,
                    {"\n"}
                    {"  "}],
                    {"\n"}
                    {"  "}wins:{" "}
                    <span className="text-[var(--accent)]">&quot;2× 1st · Top 20&quot;</span>,
                    {"\n"}
                    {"  "}paper:{" "}
                    <span className="text-[var(--text)]">&quot;JIEEE &apos;26&quot;</span>,
                    {"\n"}
                    {"  "}shipped: [
                    {"\n"}
                    {"    "}
                    <span className="text-[var(--text)]">&quot;VShieldAI.com&quot;</span>,
                    {"\n"}
                    {"    "}
                    <span className="text-[var(--text)]">&quot;JalFlow RO&quot;</span>,
                    {"\n"}
                    {"  "}],
                    {"\n"}
                    {"}"};
                  </code>
                </pre>

                {/* Bottom telemetry */}
                <div className="flex items-center justify-between border-t border-[var(--border)] pt-3.5 font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                  <span>UTF-8 · TS</span>
                  <span className="flex items-center gap-1.5 text-[var(--accent)]">
                    <ShieldCheck className="h-3 w-3" />
                    Verified Dossier
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
