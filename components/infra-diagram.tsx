const CHAIN = ["Cloudflare DNS", "Traefik", "Docker / Coolify"];
const APPS = ["GVVB", "Metron", "Clock", "Popcorn"];

export function InfraDiagram() {
  return (
    <svg
      viewBox="0 0 320 160"
      className="h-full w-full text-accent-cyan/70"
      role="img"
      aria-label="Cloudflare DNS to Traefik to Docker and Coolify to four applications in production"
    >
      {CHAIN.map((label, i) => (
        <g key={label}>
          <rect x={10} y={10 + i * 40} width="140" height="28" rx="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <text x={80} y={28 + i * 40} textAnchor="middle" fontSize="9" fill="currentColor">
            {label}
          </text>
          {i < CHAIN.length - 1 && (
            <line x1="80" y1={38 + i * 40} x2="80" y2={50 + i * 40} stroke="currentColor" strokeWidth="1.5" />
          )}
        </g>
      ))}
      <line x1="80" y1="118" x2="80" y2="123" stroke="currentColor" strokeWidth="1.5" />
      <line x1="40" y1="123" x2="250" y2="123" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      {APPS.map((app, i) => (
        <g key={app}>
          <line x1={40 + i * 70} y1="123" x2={40 + i * 70} y2="128" stroke="currentColor" strokeWidth="1" opacity="0.6" />
          <rect x={10 + i * 70} y="128" width="60" height="24" rx="5" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x={40 + i * 70} y="143" textAnchor="middle" fontSize="6" fill="currentColor">
            {app}
          </text>
        </g>
      ))}
    </svg>
  );
}
