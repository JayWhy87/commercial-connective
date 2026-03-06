// Concept A — "The Connector" (Icon + Wordmark)
// Two building silhouettes connected by an arc in Electric Teal

type LogoProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
  iconOnly?: boolean;
};

const sizes = {
  sm: { width: 140, height: 32 },
  md: { width: 200, height: 44 },
  lg: { width: 300, height: 64 },
};

export function LogoConceptA({ className = "", size = "md", iconOnly = false }: LogoProps) {
  const { width, height } = sizes[size];

  if (iconOnly) {
    return (
      <svg
        width={height}
        height={height}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        {/* Left building */}
        <rect x="8" y="24" width="16" height="32" rx="2" fill="#00D4AA" />
        <rect x="12" y="28" width="4" height="4" rx="0.5" fill="#0D1B2A" />
        <rect x="12" y="36" width="4" height="4" rx="0.5" fill="#0D1B2A" />
        <rect x="18" y="28" width="4" height="4" rx="0.5" fill="#0D1B2A" />
        <rect x="18" y="36" width="4" height="4" rx="0.5" fill="#0D1B2A" />
        {/* Right building */}
        <rect x="40" y="16" width="16" height="40" rx="2" fill="#00D4AA" />
        <rect x="44" y="20" width="4" height="4" rx="0.5" fill="#0D1B2A" />
        <rect x="44" y="28" width="4" height="4" rx="0.5" fill="#0D1B2A" />
        <rect x="50" y="20" width="4" height="4" rx="0.5" fill="#0D1B2A" />
        <rect x="50" y="28" width="4" height="4" rx="0.5" fill="#0D1B2A" />
        {/* Connecting arc */}
        <path
          d="M24 30 C32 10, 40 10, 40 22"
          stroke="#FF8800"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        {/* Arc arrow tip */}
        <path
          d="M38 18 L40 22 L36 21"
          fill="#FF8800"
        />
      </svg>
    );
  }

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 300 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Left building */}
      <rect x="4" y="24" width="14" height="32" rx="2" fill="#00D4AA" />
      <rect x="7" y="28" width="3" height="3" rx="0.5" fill="#0D1B2A" />
      <rect x="7" y="35" width="3" height="3" rx="0.5" fill="#0D1B2A" />
      <rect x="12" y="28" width="3" height="3" rx="0.5" fill="#0D1B2A" />
      <rect x="12" y="35" width="3" height="3" rx="0.5" fill="#0D1B2A" />
      {/* Right building */}
      <rect x="34" y="16" width="14" height="40" rx="2" fill="#00D4AA" />
      <rect x="37" y="20" width="3" height="3" rx="0.5" fill="#0D1B2A" />
      <rect x="37" y="27" width="3" height="3" rx="0.5" fill="#0D1B2A" />
      <rect x="43" y="20" width="3" height="3" rx="0.5" fill="#0D1B2A" />
      <rect x="43" y="27" width="3" height="3" rx="0.5" fill="#0D1B2A" />
      {/* Connecting arc */}
      <path
        d="M18 28 C28 8, 34 8, 34 20"
        stroke="#FF8800"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M32 16 L34 20 L30 19" fill="#FF8800" />
      {/* Wordmark */}
      <text x="60" y="30" fill="#F0F4F8" fontFamily="var(--font-heading), sans-serif" fontSize="14" fontWeight="300" letterSpacing="2">
        COMMERCIAL
      </text>
      <text x="60" y="50" fill="#00D4AA" fontFamily="var(--font-heading), sans-serif" fontSize="14" fontWeight="800" letterSpacing="2">
        CONNECTIVE
      </text>
    </svg>
  );
}
