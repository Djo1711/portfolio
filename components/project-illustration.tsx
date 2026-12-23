import type { ReactNode } from "react";

const PATTERNS: Record<string, ReactNode> = {
  trouvetontaf: (
    <svg viewBox="0 0 200 120" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <circle cx="100" cy="30" r="14" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="50" cy="95" r="14" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="150" cy="95" r="14" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M91 42 L59 83" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M64 95 L136 95" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M141 83 L109 42" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="100" cy="30" r="4" fill="currentColor" opacity="0.85" />
      <circle cx="50" cy="95" r="4" fill="currentColor" opacity="0.5" />
      <circle cx="150" cy="95" r="4" fill="currentColor" opacity="0.5" />
    </svg>
  ),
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
  travelai: (
    <svg viewBox="0 0 200 120" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      {[
        [30, 90, 70, 50],
        [70, 50, 120, 70],
        [120, 70, 170, 30],
        [70, 50, 100, 20],
        [30, 90, 60, 105],
      ].map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="1.5" />
      ))}
      {[
        [30, 90],
        [70, 50],
        [120, 70],
        [170, 30],
        [100, 20],
        [60, 105],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="5" fill="currentColor" opacity={i === 0 || i === 3 ? 0.9 : 0.5} />
      ))}
    </svg>
  ),
  "imdb-kafka": (
    <svg viewBox="0 0 200 120" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      {[20, 50, 80, 110, 140, 170].map((x, i) => (
        <rect key={i} x={x - 12} y="20" width="24" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
      ))}
      <line x1="10" y1="90" x2="190" y2="90" stroke="currentColor" strokeWidth="1.5" />
      {[30, 70, 110, 150].map((x, i) => (
        <circle key={i} cx={x} cy="90" r="5" fill="currentColor" opacity={i % 2 === 0 ? 0.8 : 0.5} />
      ))}
    </svg>
  ),
  "semantic-analysis": (
    <svg viewBox="0 0 200 120" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <circle cx="100" cy="60" r="38" fill="none" stroke="currentColor" strokeWidth="1.5" />
      {[
        [55, 38],
        [145, 35],
        [48, 88],
        [152, 92],
        [100, 15],
        [175, 62],
        [25, 58],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="4" fill="currentColor" opacity={i % 2 === 0 ? 0.8 : 0.4} />
      ))}
    </svg>
  ),
};

export function ProjectIllustration({ id }: { id: string }) {
  return (
    <div aria-hidden="true" className="text-ink-faint">
      {PATTERNS[id] ?? null}
    </div>
  );
}
