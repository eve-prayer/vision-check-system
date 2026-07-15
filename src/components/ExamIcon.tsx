interface ExamIconProps {
  type: string;
  className?: string;
}

export default function ExamIcon({ type, className = '' }: ExamIconProps) {
  const icons: Record<string, React.ReactNode> = {
    eye: (
      <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="2.5">
        <circle cx="32" cy="32" r="20" />
        <circle cx="32" cy="32" r="8" />
        <path d="M24 32 L32 24 L40 32" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    focus: (
      <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="2.5">
        <circle cx="32" cy="32" r="24" />
        <circle cx="32" cy="32" r="16" />
        <circle cx="32" cy="32" r="8" />
        <circle cx="32" cy="32" r="3" fill="currentColor" />
        <path d="M32 8 L32 14 M32 50 L32 56 M8 32 L14 32 M50 32 L56 32" />
      </svg>
    ),
    hexagon: (
      <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="2.5">
        <polygon points="32,4 60,18 60,46 32,60 4,46 4,18" />
        <polygon points="32,14 50,24 50,40 32,50 14,40 14,24" />
      </svg>
    ),
    layoutGrid: (
      <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="2.5">
        <rect x="10" y="10" width="16" height="16" rx="3" />
        <rect x="38" y="10" width="16" height="16" rx="3" />
        <rect x="10" y="38" width="16" height="16" rx="3" />
        <rect x="38" y="38" width="16" height="16" rx="3" />
        <circle cx="32" cy="32" r="6" fill="currentColor" />
        <path d="M28 32 L36 32 M32 28 L32 36" />
      </svg>
    ),
    square: (
      <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="2.5">
        <rect x="14" y="14" width="36" height="36" rx="4" />
        <rect x="22" y="22" width="20" height="20" />
        <circle cx="32" cy="32" r="4" fill="currentColor" />
      </svg>
    ),
    sparkles: (
      <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="2.5">
        <circle cx="32" cy="32" r="20" />
        <circle cx="20" cy="20" r="3" fill="currentColor" />
        <circle cx="44" cy="20" r="3" fill="currentColor" />
        <circle cx="20" cy="44" r="3" fill="currentColor" />
        <circle cx="44" cy="44" r="3" fill="currentColor" />
        <circle cx="32" cy="14" r="2.5" fill="currentColor" />
        <circle cx="32" cy="50" r="2.5" fill="currentColor" />
        <circle cx="14" cy="32" r="2.5" fill="currentColor" />
        <circle cx="50" cy="32" r="2.5" fill="currentColor" />
        <circle cx="32" cy="32" r="4" fill="currentColor" />
      </svg>
    ),
    alignJustify: (
      <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="3">
        <line x1="14" y1="18" x2="50" y2="18" />
        <line x1="14" y1="32" x2="50" y2="32" />
        <line x1="14" y1="46" x2="50" y2="46" />
        <line x1="20" y1="25" x2="44" y2="25" strokeWidth="4" />
      </svg>
    ),
    grid3x3: (
      <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="2.5">
        <circle cx="18" cy="18" r="3" fill="currentColor" />
        <circle cx="32" cy="18" r="3" fill="currentColor" />
        <circle cx="46" cy="18" r="3" fill="currentColor" />
        <circle cx="18" cy="32" r="3" fill="currentColor" />
        <circle cx="32" cy="32" r="3" fill="currentColor" />
        <circle cx="46" cy="32" r="3" fill="currentColor" />
        <circle cx="18" cy="46" r="3" fill="currentColor" />
        <circle cx="32" cy="46" r="3" fill="currentColor" />
        <circle cx="46" cy="46" r="3" fill="currentColor" />
        <rect x="14" y="14" width="36" height="36" rx="4" />
      </svg>
    ),
    columns: (
      <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="2.5">
        <rect x="8" y="12" width="20" height="40" rx="4" />
        <rect x="36" y="12" width="20" height="40" rx="4" />
        <path d="M14 24 L24 24 M14 32 L24 32 M14 40 L24 40" />
        <path d="M42 24 L52 24 M42 32 L52 32 M42 40 L52 40" />
      </svg>
    ),
    activity: (
      <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="2.5">
        <circle cx="32" cy="32" r="24" />
        <circle cx="32" cy="32" r="18" />
        <path d="M22 26 Q32 18 42 26" strokeLinecap="round" />
        <path d="M18 36 Q32 50 46 36" strokeLinecap="round" />
        <circle cx="32" cy="32" r="3" fill="currentColor" />
      </svg>
    ),
    maximize: (
      <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="2.5">
        <circle cx="32" cy="32" r="22" />
        <circle cx="32" cy="32" r="16" />
        <circle cx="32" cy="32" r="8" />
        <path d="M26 26 L38 38 M38 26 L26 38" strokeLinecap="round" />
      </svg>
    ),
    merge: (
      <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="2.5">
        <rect x="12" y="16" width="20" height="32" rx="4" />
        <rect x="32" y="16" width="20" height="32" rx="4" />
        <rect x="24" y="24" width="16" height="16" fill="currentColor" opacity="0.2" />
      </svg>
    ),
  };

  return icons[type] || icons.eye;
}
