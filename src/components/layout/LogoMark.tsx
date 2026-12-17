// Navy square, paper "A" whose crossbar runs out to a brass square (a booked meeting).
// Same artwork as public/logo.svg and src/app/favicon.ico. Rationale: docs/brand-research.md.
export function LogoMark({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" fill="var(--accent-color)" />
      <g transform="translate(-2.2 1)">
        <path
          fill="var(--bg-primary)"
          fillRule="evenodd"
          d="M8.5 24 15 6.5h2L23.5 24h-3l-1.6-4.6h-5.8L11.5 24zm5.5-7h4L16 11.2z"
        />
        <rect x="20.4" y="17" width="4.6" height="2.4" fill="var(--bg-primary)" />
        <rect x="25.6" y="16.8" width="2.8" height="2.8" fill="var(--brass)" />
      </g>
    </svg>
  );
}
