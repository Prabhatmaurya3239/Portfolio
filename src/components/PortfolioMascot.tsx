"use client";

import { useEffect, useRef, useState } from "react";
import { Mascot } from "page-mascot";
import { Sparkles, X } from "lucide-react";

interface Point {
  x: number;
  y: number;
}

function randomBetween(min: number, max: number): number {
  return min + Math.random() * Math.max(0, max - min);
}

function pickRandomPoint(
  w: number,
  h: number,
  size: number,
  prev: Point | null
): Point {
  const pad = 16;
  const minX = pad;
  const maxX = Math.max(pad, w - size - pad - 8);
  const minY = 96; // clear fixed 80px navbar
  const maxY = Math.max(minY, h - size - pad);

  // Pick a random spot anywhere across the viewport with a decent travel distance
  let best: Point = {
    x: randomBetween(minX, maxX),
    y: randomBetween(minY, maxY),
  };

  if (!prev) return best;

  for (let i = 0; i < 8; i++) {
    const candidate: Point = {
      x: randomBetween(minX, maxX),
      y: randomBetween(minY, maxY),
    };
    const dist = Math.hypot(candidate.x - prev.x, candidate.y - prev.y);
    const minDist = Math.min(w, h) * 0.25;
    if (dist >= minDist) {
      return candidate;
    }
    best = candidate;
  }

  return best;
}

export default function PortfolioMascot() {
  const [mounted, setMounted] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pos, setPos] = useState<Point>({ x: 24, y: 120 });
  const [moveDurationMs, setMoveDurationMs] = useState(3200);
  const [rippleKey, setRippleKey] = useState(0);
  const [poked, setPoked] = useState(false);

  const posRef = useRef<Point | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const size = isMobile ? 76 : 104;

  // Initialize and keep inside viewport on resize
  useEffect(() => {
    const syncViewport = () => {
      const mobile = window.innerWidth < 640;
      setIsMobile(mobile);
      const s = mobile ? 76 : 104;
      const next = posRef.current
        ? {
            x: Math.min(
              Math.max(16, posRef.current.x),
              Math.max(16, window.innerWidth - s - 24)
            ),
            y: Math.min(
              Math.max(96, posRef.current.y),
              Math.max(96, window.innerHeight - s - 16)
            ),
          }
        : pickRandomPoint(window.innerWidth, window.innerHeight, s, null);
      posRef.current = next;
      setPos(next);
    };

    syncViewport();
    setMounted(true);
    window.addEventListener("resize", syncViewport, { passive: true });
    return () => window.removeEventListener("resize", syncViewport);
  }, []);

  // Random roam -> pause for a few seconds -> roam again anywhere across the page
  useEffect(() => {
    if (!mounted || hidden || hovered) return;

    const scheduleNextHop = (initialDelayMs?: number) => {
      const pauseMs =
        initialDelayMs ?? Math.round(randomBetween(1800, 4200));

      timerRef.current = setTimeout(() => {
        const next = pickRandomPoint(
          window.innerWidth,
          window.innerHeight,
          size,
          posRef.current
        );
        const travelMs = Math.round(randomBetween(2200, 4000));
        posRef.current = next;
        setMoveDurationMs(travelMs);
        setPos(next);

        // Wait for the glide to finish before scheduling the next random pause
        timerRef.current = setTimeout(() => {
          scheduleNextHop();
        }, travelMs);
      }, pauseMs);
    };

    scheduleNextHop(1200);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [mounted, hidden, hovered, size]);

  if (!mounted) return null;

  if (hidden) {
    return (
      <button
        type="button"
        onClick={() => setHidden(false)}
        aria-label="Show mascot"
        className="fixed bottom-4 right-4 z-[90] inline-flex cursor-pointer items-center gap-1.5 border border-[#303139] bg-[#111317]/95 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.2em] text-[#D4AF37] backdrop-blur-md transition-colors hover:border-[#D4AF37]"
      >
        <Sparkles className="h-3 w-3" />
        Mascot
      </button>
    );
  }

  const handlePoke = () => {
    setRippleKey((prev) => prev + 1);
    setPoked(true);
  };

  return (
    <div
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
        transition: `transform ${moveDurationMs}ms cubic-bezier(0.37, 0, 0.63, 1)`,
        willChange: "transform",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="fixed top-0 left-0 z-[90]"
    >
      <div className="group relative flex items-center justify-center">
        <button
          type="button"
          onClick={() => setHidden(true)}
          aria-label="Hide mascot"
          className="absolute -top-1 -right-1 z-20 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border border-[#303139] bg-[#0B0C0E] text-[#A6A6A6] opacity-70 transition-all hover:border-[#D4AF37] hover:text-[#D4AF37] sm:opacity-0 sm:group-hover:opacity-100"
        >
          <X className="h-3 w-3" />
        </button>

        {/* Breathing antique-gold halo */}
        <div
          className="animate-gold-pulse pointer-events-none absolute h-20 w-20 rounded-full bg-[#D4AF37] blur-2xl sm:h-24 sm:w-24"
          aria-hidden="true"
        />

        {/* Click ripple burst */}
        {poked && (
          <span
            key={rippleKey}
            className="animate-ripple-out pointer-events-none absolute h-20 w-20 rounded-full border border-[#D4AF37] sm:h-24 sm:w-24"
            aria-hidden="true"
          />
        )}

        {/* Pure roaming Clockwork character — no text pill */}
        <div
          onClick={handlePoke}
          className="animate-mascot-float relative z-10 cursor-pointer select-none drop-shadow-[0_12px_26px_rgba(0,0,0,0.72)] transition-transform duration-300 group-hover:scale-105"
        >
          <Mascot
            directions="/mascots/clockwork-directions.webp"
            reactions="/mascots/clockwork-reactions.webp"
            size={size}
            label="Clockwork mascot"
          />
        </div>
      </div>
    </div>
  );
}
