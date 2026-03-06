// Concept C — "Bold Wordmark" (Typography-Only)
// "COMMERCIAL" thin, "CONNECTIVE" extra bold, teal underline bar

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

export function LogoConceptC({ className = "", size = "md", iconOnly = false }: LogoProps) {
  const { width, height } = sizes[size];

  if (iconOnly) {
    // For icon-only, use a bold "CC" mark with the underline
    return (
      <svg
        width={height}
        height={height}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <text x="4" y="44" fill="#F0F4F8" fontFamily="var(--font-heading), sans-serif" fontSize="40" fontWeight="800" letterSpacing="-2">
          CC
        </text>
        {/* Teal underline bar */}
        <rect x="4" y="50" width="56" height="4" rx="2" fill="#00D4AA" />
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
      {/* COMMERCIAL - thin weight */}
      <text x="0" y="24" fill="#F0F4F8" fontFamily="var(--font-heading), sans-serif" fontSize="16" fontWeight="300" letterSpacing="3">
        COMMERCIAL
      </text>
      {/* CONNECTIVE - extra bold */}
      <text x="0" y="50" fill="#F0F4F8" fontFamily="var(--font-heading), sans-serif" fontSize="22" fontWeight="800" letterSpacing="2">
        CONNECTIVE
      </text>
      {/* Electric Teal underline bar extending past text */}
      <rect x="0" y="55" width="200" height="3" rx="1.5" fill="#00D4AA" />
    </svg>
  );
}
