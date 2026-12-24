import { Code2, Cpu, Database, Layout, Server, Shield } from "lucide-react";
import { SKILL_GROUPS, type SkillGroup } from "@/data/portfolio";

const ICONS: Record<SkillGroup["icon"], typeof Code2> = {
  code: Code2,
  server: Server,
  layout: Layout,
  cpu: Cpu,
  shield: Shield,
  database: Database,
};

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-[var(--border)] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="mb-14 max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[var(--accent)]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--accent)]">
              Technical Matrix
            </span>
          </div>
          <h2 className="font-serif text-4xl font-light tracking-tight text-[var(--text)] sm:text-5xl lg:text-6xl">
            Skills &amp;{" "}
            <em className="italic font-light text-[var(--accent)]">
              Disciplines
            </em>
          </h2>
        </div>

        {/* 3-column modular grid separated by 1px gap showing background border color */}
        <div className="grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => {
            const Icon = ICONS[group.icon];
            return (
              <div
                key={group.id}
                className="flex flex-col bg-[var(--bg)] p-8 transition-colors duration-300 hover:bg-[var(--bg-surface)] lg:p-10"
              >
                <div className="mb-8 flex items-center justify-between">
                  <h3 className="font-serif text-2xl font-normal text-[var(--text)]">
                    {group.title}
                  </h3>
                  <Icon
                    className="h-5 w-5 text-[var(--accent)]"
                    strokeWidth={1.5}
                  />
                </div>

                <div className="mt-auto">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between gap-3 border-b border-[var(--border)] py-3.5 last:border-b-0"
                    >
                      <span className="min-w-0 text-sm text-[var(--text)]">
                        {skill.name}
                      </span>
                      <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
