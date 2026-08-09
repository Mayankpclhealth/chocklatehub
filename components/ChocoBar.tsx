interface ChocoBarProps {
  id: string;
  barColor: string;
  wrapColor: string;
  className?: string;
}

// A hand-drawn-style chocolate bar: foil wrapper with a peeled corner,
// a scored bar underneath, a glossy sheen and a little wax-seal monogram.
// Used everywhere instead of stock photography so every product has a
// consistent, on-brand look with zero image dependencies.
export default function ChocoBar({ id, barColor, wrapColor, className = "" }: ChocoBarProps) {
  const shineId = `bar-shine-${id}`;
  const foilId = `bar-foil-${id}`;

  return (
    <svg viewBox="0 0 220 280" className={className} role="img" aria-label="Illustrated chocolate bar">
      <defs>
        <linearGradient id={shineId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="40%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={foilId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F6D889" />
          <stop offset="100%" stopColor="#C89530" />
        </linearGradient>
      </defs>

      {/* wrapper */}
      <rect x="10" y="10" width="200" height="260" rx="18" fill={wrapColor} />

      {/* peeled foil corner */}
      <path d="M150,10 L210,10 L210,72 C180,56 158,40 150,10 Z" fill={`url(#${foilId})`} />

      {/* chocolate window */}
      <rect x="28" y="60" width="164" height="190" rx="10" fill={barColor} />

      {/* segment grid lines */}
      <g stroke="rgba(0,0,0,0.18)" strokeWidth="2">
        <line x1="28" y1="107" x2="192" y2="107" />
        <line x1="28" y1="154" x2="192" y2="154" />
        <line x1="28" y1="201" x2="192" y2="201" />
        <line x1="69" y1="60" x2="69" y2="250" />
        <line x1="110" y1="60" x2="110" y2="250" />
        <line x1="151" y1="60" x2="151" y2="250" />
      </g>

      {/* glossy highlight */}
      <rect x="28" y="60" width="164" height="190" rx="10" fill={`url(#${shineId})`} />

      {/* wax-seal monogram */}
      <circle cx="110" cy="225" r="17" fill={`url(#${foilId})`} stroke="#7A4B10" strokeWidth="1" />
      <text x="110" y="230" textAnchor="middle" fontFamily="Georgia, serif" fontSize="13" fill="#4A2A0A">
        CH
      </text>
    </svg>
  );
}
