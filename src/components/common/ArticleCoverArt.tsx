const palette: [string, string][] = [
  ["#0b3d91", "#66d9cc"],
  ["#006a62", "#8dadff"],
  ["#345baf", "#81f3e5"],
  ["#283044", "#b1c5ff"],
  ["#006f66", "#dae2ff"],
  ["#002869", "#84f5e8"],
];

export function ArticleCoverArt({ seed = 0, className = "" }: { seed?: number; className?: string }) {
  const [from, to] = palette[seed % palette.length];
  const gradId = `article-grad-${seed}`;
  return (
    <svg viewBox="0 0 320 180" className={`h-full w-full ${className}`} preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill={`url(#${gradId})`} />
      <circle cx={80 + (seed % 3) * 40} cy="50" r="60" fill="white" opacity="0.08" />
      <circle cx="250" cy="140" r="80" fill="white" opacity="0.06" />
      <path
        d="M160 60c-9 10-20 14-30 10-4 12-2 25 10 33-5 10-2 21 7 27 5-6 10-9 13-9s8 3 13 9c9-6 12-17 7-27 12-8 14-21 10-33-10 4-21 0-30-10Z"
        fill="white"
        opacity="0.8"
      />
    </svg>
  );
}
