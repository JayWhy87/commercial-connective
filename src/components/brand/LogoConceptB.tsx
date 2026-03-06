// Concept B — "CC Monogram" (Interlocking C letters)
// First C in Electric Teal, second in Blazing Amber with overlap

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

export function LogoConceptB({ className = "", size = "md", iconOnly = false }: LogoProps) {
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
        {/* First C - Electric Teal */}
        <path
          d="M28 12 A20 20 0 1 0 28 52"
          stroke="#00D4AA"
          strokeWidth="7"
          fill="none"
          strokeLinecap="round"
        />
        {/* Second C - Blazing Amber (offset right) */}
        <path
          d="M40 12 A20 20 0 1 0 40 52"
          stroke="#FF8800"
          strokeWidth="7"
          fill="none"
          strokeLinecap="round"
          opacity="0.85"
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
      {/* First C - Electric Teal */}
      <path
        d="M26 8 A24 24 0 1 0 26 56"
        stroke="#00D4AA"
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
      />
      {/* Second C - Blazing Amber (offset) */}
      <path
        d="M38 8 A24 24 0 1 0 38 56"
        stroke="#FF8800"
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
        opacity="0.85"
      />
      {/* Wordmark */}
      <text x="70" y="28" fill="#F0F4F8" fontFamily="var(--font-heading), sans-serif" fontSize="11" fontWeight="400" letterSpacing="4">
        COMMERCIAL
      </text>
      <text x="70" y="48" fill="#F0F4F8" fontFamily="var(--font-heading), sans-serif" fontSize="11" fontWeight="400" letterSpacing="4">
        CONNECTIVE
      </text>
    </svg>
  );
}
