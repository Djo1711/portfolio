import type { ReactNode } from "react";

const PATTERNS: Record<string, ReactNode> = {
  gvvb: (
    <svg viewBox="0 0 200 120" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <line x1="0" y1="60" x2="200" y2="60" stroke="currentColor" strokeWidth="1.5" />
      <line x1="100" y1="0" x2="100" y2="120" stroke="currentColor" strokeWidth="1.5" />
      <rect x="10" y="10" width="180" height="100" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M85 0 Q100 30 115 0" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  "metron-pricing": (
    <svg viewBox="0 0 200 120" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      {[20, 45, 70, 95, 120, 145, 170].map((x, i) => (
        <g key={x}>
          <line x1={x} y1={20 + (i % 3) * 10} x2={x} y2={100 - (i % 2) * 15} stroke="currentColor" strokeWidth="1.5" />
          <rect x={x - 5} y={40 + (i % 4) * 8} width="10" height="26" fill="currentColor" opacity="0.6" />
        </g>
      ))}
    </svg>
  ),
  "rubiks-clock": (
    <svg viewBox="0 0 200 120" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      {Array.from({ length: 4 }).map((_, row) =>
        Array.from({ length: 6 }).map((_, col) => (
          <circle
            key={`${row}-${col}`}
            cx={20 + col * 32}
            cy={20 + row * 28}
            r="10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        )),
      )}
    </svg>
  ),
  "soiree-popcorn": (
    <svg viewBox="0 0 200 120" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect x="10" y="10" width="180" height="100" rx="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      {Array.from({ length: 8 }).map((_, i) => (
        <circle key={`t-${i}`} cx={25 + i * 22} cy="20" r="5" fill="currentColor" opacity="0.5" />
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <circle key={`b-${i}`} cx={25 + i * 22} cy="100" r="5" fill="currentColor" opacity="0.5" />
      ))}
    </svg>
  ),
};

export function ProjectIllustration({ id }: { id: string }) {
  return (
    <div aria-hidden="true" className="text-accent-cyan/40">
      {PATTERNS[id] ?? null}
    </div>
  );
}
