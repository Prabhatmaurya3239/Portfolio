"use client";

import Image from "next/image";
import { Play, ShieldCheck, Activity, Radio, Leaf, Wrench, Share2, Compass } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectVisualProps {
  project: ProjectItem;
}

export default function ProjectVisual({ project }: ProjectVisualProps) {
  if (
    (project.visualKind === "vshield" ||
      project.visualKind === "vanyaai" ||
      project.visualKind === "watchparty" ||
      project.visualKind === "helphave" ||
      project.visualKind === "carmechanic" ||
      project.visualKind === "phytivra") &&
    project.coverImage
  ) {
    const isProduction = project.scope === "production";
    const isEditorialArt =
      project.visualKind === "carmechanic" ||
      project.visualKind === "phytivra";
    const useLightMatte =
      project.visualKind === "vshield" ||
      project.visualKind === "vanyaai" ||
      project.visualKind === "helphave";

    return (
      <div
        className={`relative aspect-[16/9] w-full overflow-hidden border border-[var(--border)] ${
          isEditorialArt
            ? "bg-[#0B0C0E]"
            : useLightMatte
            ? "bg-[#14161A]"
            : "bg-[#0B0C0E]"
        }`}
      >
        <Image
          src={project.coverImage}
          alt={`${project.title} preview`}
          fill
          className={`${
            isEditorialArt ? "object-cover object-center" : "object-contain"
          } p-0 opacity-95 transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-100`}
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-50 transition-opacity duration-500 group-hover:opacity-20" />
        <div className="absolute bottom-3 left-3 flex items-center gap-2 border border-white/20 bg-black/75 px-3 py-1.5 backdrop-blur-sm">
          {isProduction ? (
            <ShieldCheck className="h-3 w-3 text-[#D4AF37]" />
          ) : (
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
          )}
          <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#F3F1EC]">
            {project.media.length > 1
              ? `${project.media.length} Views · Click to Inspect`
              : isProduction
              ? "Public Launch · Inspect"
              : isEditorialArt
              ? "Personal Project · Details"
              : "Personal Demo · Preview"}
          </span>
        </div>
        <div className="absolute top-3 right-3 border border-white/20 bg-black/70 px-2.5 py-1 backdrop-blur-sm">
          <span className="font-mono text-[8px] uppercase tracking-[0.22em] text-[#D4AF37]">
            {isProduction ? "Public Prod" : "Personal"}
          </span>
        </div>
      </div>
    );
  }

  if (project.visualKind === "jalflow") {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden border border-[var(--border)] bg-[var(--bg-elevated)]">
        <div className="flex h-full w-full items-center justify-center gap-3 px-4 py-4 transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:gap-5 sm:px-8">
          {/* Left phone */}
          <div className="relative h-[88%] aspect-[9/19.5] translate-y-1.5 overflow-hidden rounded-xl border border-[var(--border)] bg-white shadow-lg">
            <Image
              src="/assets/jalflow/calls-orders-en.jpeg"
              alt="JalFlow RO Calls & Quick Order Entry"
              fill
              className="object-contain"
              sizes="180px"
            />
          </div>
          {/* Center hero phone */}
          <div className="relative z-10 h-[96%] aspect-[9/19.5] overflow-hidden rounded-xl border-2 border-[var(--accent)]/60 bg-white shadow-2xl">
            <Image
              src="/assets/jalflow/delivery-route-en.png"
              alt="JalFlow RO Delivery Route Dashboard"
              fill
              className="object-contain"
              sizes="200px"
            />
          </div>
          {/* Right phone */}
          <div className="relative h-[88%] aspect-[9/19.5] translate-y-1.5 overflow-hidden rounded-xl border border-[var(--border)] bg-white shadow-lg">
            <Image
              src="/assets/jalflow/whatsapp-feed-hi.jpeg"
              alt="JalFlow RO WhatsApp & OCR Hindi Screen"
              fill
              className="object-contain"
              sizes="180px"
            />
          </div>
        </div>
        <div className="absolute bottom-3 left-3 flex items-center gap-2 border border-[var(--border)] bg-[var(--bg)]/90 px-3 py-1.5 backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[var(--text)]">
            5 Screens · EN / हिंदी · Tap to View
          </span>
        </div>
        <div className="absolute top-3 right-3 border border-[var(--border)] bg-[var(--bg)]/90 px-2.5 py-1 backdrop-blur-sm">
          <span className="font-mono text-[8px] uppercase tracking-[0.22em] text-[var(--accent)]">
            Public Prod
          </span>
        </div>
      </div>
    );
  }

  if (project.visualKind === "healthcare") {
    return (
      <div className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden border border-[var(--border)] bg-[#101216] p-6 text-[#F3F1EC] sm:p-8">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(#D4AF37 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative flex items-center justify-between border-b border-[#303139] pb-3">
          <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#D4AF37]">
            clinical-api · v1.0
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#A6A6A6]">
            PostgreSQL 16 · SimpleJWT
          </span>
        </div>

        <div className="relative my-auto space-y-2.5 font-mono text-[11px] transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          <div className="flex items-center justify-between border border-[#303139] bg-[#161920] px-3 py-2">
            <span>
              <span className="text-[#D4AF37]">POST</span> /api/auth/token/
            </span>
            <span className="text-[10px] text-[#7BD88F]">200 OK</span>
          </div>
          <div className="flex items-center justify-between border border-[#303139] bg-[#161920] px-3 py-2">
            <span>
              <span className="text-[#D4AF37]">GET</span> /api/patients/
            </span>
            <span className="text-[10px] text-[#A6A6A6]">USER-SCOPED</span>
          </div>
          <div className="flex items-center justify-between border border-[#303139] bg-[#161920] px-3 py-2">
            <span>
              <span className="text-[#D4AF37]">GET</span> /api/patients/999/
            </span>
            <span className="text-[10px] text-[#E59866]">404 ANTI-IDOR</span>
          </div>
        </div>

        <div className="relative flex items-center justify-between pt-2">
          <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#A6A6A6]">
            32 Automated API Tests
          </span>
          <span className="inline-flex items-center gap-2 border border-[#D4AF37] bg-[#D4AF37]/15 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.22em] text-[#D4AF37] transition-colors group-hover:bg-[#D4AF37] group-hover:text-[#0B0C0E]">
            <Play className="h-3 w-3 fill-current" />
            Watch API Demo
          </span>
        </div>
      </div>
    );
  }

  // Bespoke Modern Editorial schematic covers for remaining projects
  const configs: Record<
    string,
    {
      icon: typeof Compass;
      monoTop: string;
      monogram: string;
      diagram: string[];
      footerLeft: string;
      footerRight: string;
    }
  > = {
    vanyaai: {
      icon: Compass,
      monoTop: "LANGGRAPH · GBIF · VISION MODEL",
      monogram: "VANYA",
      diagram: ["Voice/Image", "→", "StateGraph", "→", "Verified API"],
      footerLeft: "Bilingual EN / Hindi",
      footerRight: "186 Tests · HMAC Wallet",
    },
    watchparty: {
      icon: Radio,
      monoTop: "NEXT.JS SSR · SOCKET.IO · EXPRESS",
      monogram: "SYNC",
      diagram: ["Host Room", "→", "O(1) Relay", "→", "<1.5s Drift"],
      footerLeft: "RBAC 3-Role Control",
      footerRight: "Single-Port Realtime",
    },
    helphave: {
      icon: Share2,
      monoTop: "DJANGO 4.2 · 6 MODULAR APPS",
      monogram: "SHARE",
      diagram: ["Listing", "→", "Pending", "→", "Completed"],
      footerLeft: "XSS-Safe Post Chat",
      footerRight: "~2 kg CO₂ / Exchange",
    },
    carmechanic: {
      icon: Wrench,
      monoTop: "REACT 19 · 3-TIER AI FAILOVER",
      monogram: "AUTO",
      diagram: ["Primary LLM", "→", "Fallback LLM", "→", "Rule Engine"],
      footerLeft: "25 MB Multimodal Upload",
      footerRight: "14 Automated Tests",
    },
    phytivra: {
      icon: Leaf,
      monoTop: "FLUTTER · DJANGO · AGENTIC AI",
      monogram: "FLORA",
      diagram: ["Leaf Scan", "→", "ML Model", "→", "Cure Plan"],
      footerLeft: "Team Lead · EN / HI",
      footerRight: "11 Backend Tests",
    },
  };

  const cfg = configs[project.visualKind] || {
    icon: Activity,
    monoTop: "SYSTEM ARCHITECTURE",
    monogram: project.index,
    diagram: ["Input", "→", "Engine", "→", "Output"],
    footerLeft: "Verified Project",
    footerRight: "Inspect Details",
  };
  const Icon = cfg.icon;

  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border border-[var(--border)] bg-[var(--bg-elevated)] p-6 transition-colors duration-500 sm:p-8">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="relative flex items-center justify-between">
        <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-[var(--accent)]">
          {cfg.monoTop}
        </span>
        <Icon className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.5} />
      </div>

      <div className="relative my-auto transition-transform duration-700 ease-out group-hover:scale-105">
        <div className="font-serif text-4xl font-light tracking-tight text-[var(--text)]/90 sm:text-5xl">
          {cfg.monogram}
          <span className="ml-2 font-mono text-xs text-[var(--accent)]">
            /{project.index}
          </span>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
          {cfg.diagram.map((token, idx) =>
            token === "→" ? (
              <span key={idx} className="text-[var(--accent)]">
                →
              </span>
            ) : (
              <span
                key={idx}
                className="border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-[var(--text)]"
              >
                {token}
              </span>
            )
          )}
        </div>
      </div>

      <div className="relative flex items-center justify-between border-t border-[var(--border)] pt-3 font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
        <span>{cfg.footerLeft}</span>
        <span className="text-[var(--accent)]">{cfg.footerRight}</span>
      </div>
    </div>
  );
}
