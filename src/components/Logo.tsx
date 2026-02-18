export function Logo({ className = "", size = "default" }: { className?: string; size?: "small" | "default" | "large" }) {
  const dimensions = {
    small: { width: 140, height: 48 },
    default: { width: 200, height: 64 },
    large: { width: 320, height: 100 },
  };
  const { width, height } = dimensions[size];

  return (
    <svg
      viewBox="0 0 400 120"
      width={width}
      height={height}
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Oval */}
      <ellipse cx="60" cy="60" rx="48" ry="55" stroke="currentColor" strokeWidth="3" fill="none" />
      {/* F letter */}
      <path d="M38 30 L38 90 M38 30 L68 30 M38 55 L60 55" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      {/* P letter */}
      <path d="M55 30 L55 90 M55 30 L72 30 Q82 30 82 42 Q82 54 72 54 L55 54" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* FRIEDE. text */}
      <text x="122" y="62" fontFamily="Georgia, 'Times New Roman', serif" fontSize="46" fontWeight="300" letterSpacing="8" fill="currentColor">
        FRIEDE.
      </text>
      {/* Accent bar */}
      <rect x="124" y="78" width="28" height="4" rx="1" fill="currentColor" opacity="0.7" />
      {/* PROPERTY MANAGEMENT */}
      <text x="158" y="92" fontFamily="Georgia, 'Times New Roman', serif" fontSize="13" fontWeight="300" letterSpacing="5" fill="currentColor" opacity="0.85">
        PROPERTY MANAGEMENT
      </text>
    </svg>
  );
}

export function LogoIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      width={36}
      height={36}
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="60" cy="60" rx="48" ry="55" stroke="currentColor" strokeWidth="3" fill="none" />
      <path d="M38 30 L38 90 M38 30 L68 30 M38 55 L60 55" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M55 30 L55 90 M55 30 L72 30 Q82 30 82 42 Q82 54 72 54 L55 54" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
