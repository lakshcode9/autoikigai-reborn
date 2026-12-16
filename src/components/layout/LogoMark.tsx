// Navy square, paper "A", brass baseline. Same artwork as public/logo.svg (favicon).
export function LogoMark({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" fill="var(--accent-color)" />
      <path
        fill="var(--bg-primary)"
        fillRule="evenodd"
        d="M8.5 24 15 6.5h2L23.5 24h-3l-1.6-4.6h-5.8L11.5 24zm5.5-7h4L16 11.2z"
      />
      <rect x="8.5" y="26" width="15" height="1.3" fill="var(--brass)" />
    </svg>
  );
}
