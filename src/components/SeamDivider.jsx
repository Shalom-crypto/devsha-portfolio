const COLORS = { dark: "#0C0B0A", light: "#F7F5F2" };

// A diagonal seam where one section's background meets the next, with a thin
// glowing accent line tracing the boundary. Purely decorative (aria-hidden),
// sits between two <Tone> sections in the page flow — not fixed, not repeated.
export default function SeamDivider({ from = "dark", to = "light" }) {
  const fromColor = COLORS[from];
  const toColor = COLORS[to];

  return (
    <div className="relative h-14 sm:h-20 overflow-hidden select-none" aria-hidden="true">
      <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="block w-full h-full">
        <polygon points="0,0 100,0 100,14 0,6" fill={fromColor} />
        <polygon points="0,6 100,14 100,20 0,20" fill={toColor} />
        <defs>
          <filter id={`seam-glow-${from}-${to}`} x="-20%" y="-300%" width="140%" height="700%">
            <feGaussianBlur stdDeviation="1.1" />
          </filter>
        </defs>
        <line
          x1="0" y1="6" x2="100" y2="14"
          stroke="#FF6B47"
          strokeWidth="0.7"
          opacity="0.5"
          filter={`url(#seam-glow-${from}-${to})`}
        />
        <line x1="0" y1="6" x2="100" y2="14" stroke="#FF8A66" strokeWidth="0.15" opacity="0.85" />
      </svg>
    </div>
  );
}
