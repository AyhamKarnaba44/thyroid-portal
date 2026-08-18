import type { DiseaseCategory } from "@/types";

const gradients: Record<DiseaseCategory, [string, string]> = {
  hypothyroidism: ["#0b3d91", "#66d9cc"],
  hyperthyroidism: ["#006a62", "#8dadff"],
  autoimmune: ["#345baf", "#81f3e5"],
  nodules: ["#283044", "#b1c5ff"],
  other: ["#006f66", "#dae2ff"],
};

/**
 * Renders a soft abstract gradient "cover" illustration for a disease card,
 * evoking the glowing translucent medical-shape style from the Stitch
 * mockups without depending on external stock photography (which would be
 * either copyrighted or a broken hotlink risk in production).
 */
export function DiseaseCoverArt({ category, seed = 0 }: { category: DiseaseCategory; seed?: number }) {
  const [from, to] = gradients[category];
  const gradId = `disease-grad-${category}-${seed}`;
  return (
    <svg viewBox="0 0 320 160" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
      </defs>
      <rect width="320" height="160" fill={`url(#${gradId})`} />
      <circle cx={60 + seed * 30} cy="40" r="70" fill="white" opacity="0.08" />
      <circle cx="260" cy="120" r="90" fill="white" opacity="0.06" />
      <path
        d="M160 55c-9 10-20 14-30 10-4 12-2 25 10 33-5 10-2 21 7 27 5-6 10-9 13-9s8 3 13 9c9-6 12-17 7-27 12-8 14-21 10-33-10 4-21 0-30-10Z"
        fill="white"
        opacity="0.85"
      />
    </svg>
  );
}
