export default function LogoIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="16" stroke="#1DA1A4" strokeWidth="2" />
      <circle cx="20" cy="20" r="12" stroke="#1DA1A4" strokeWidth="1.5" />
      <path
        d="M20 8 L20 12 M20 28 L20 32 M8 20 L12 20 M28 20 L32 20"
        stroke="#1DA1A4"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M14 14 L17 17 M26 26 L23 23 M26 14 L23 17 M14 26 L17 23"
        stroke="#F5A623"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
