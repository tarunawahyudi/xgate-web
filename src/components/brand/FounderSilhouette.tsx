/** Placeholder foto founder: siluet bergaya brand, jelas bukan foto asli. TODO(foto asli founder). */
export function FounderSilhouette({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 280" className={className} role="img" aria-label="Ilustrasi siluet (foto menyusul)">
      <rect width="240" height="280" fill="#ECFDF5" />
      <g stroke="#D1FAE5" strokeWidth="1">
        {Array.from({ length: 14 }, (_, i) => (
          <line key={`h${i}`} x1="0" x2="240" y1={i * 20} y2={i * 20} />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <line key={`v${i}`} y1="0" y2="280" x1={i * 20} x2={i * 20} />
        ))}
      </g>
      <circle cx="120" cy="112" r="46" fill="#064E3B" />
      <path d="M36 280c4-56 40-88 84-88s80 32 84 88z" fill="#064E3B" />
      <path
        d="M0 236h70l8-10 8 18 10-40 10 52 8-20h126"
        fill="none"
        stroke="#10B981"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
