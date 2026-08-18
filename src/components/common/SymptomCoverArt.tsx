import { Thermometer, Snowflake, BatteryLow, Scale, TrendingDown, Sparkles, type LucideIcon } from "lucide-react";
import type { SymptomGroup } from "@/types";

const groupStyle: Record<SymptomGroup, { from: string; to: string; icon: LucideIcon }> = {
  energy: { from: "#006a62", to: "#8dadff", icon: BatteryLow },
  weight: { from: "#0b3d91", to: "#66d9cc", icon: Scale },
  mood: { from: "#345baf", to: "#81f3e5", icon: Sparkles },
  physical: { from: "#283044", to: "#b1c5ff", icon: TrendingDown },
  other: { from: "#006f66", to: "#dae2ff", icon: Thermometer },
};

/** Optional per-symptom icon overrides for a bit more visual variety within a group. */
const slugIconOverrides: Record<string, LucideIcon> = {
  "cold-intolerance": Snowflake,
  "excessive-sweating": Thermometer,
};

export function SymptomCoverArt({ group, slug }: { group: SymptomGroup; slug?: string }) {
  const { from, to, icon: DefaultIcon } = groupStyle[group];
  const Icon = (slug && slugIconOverrides[slug]) || DefaultIcon;
  const gradId = `symptom-grad-${group}-${slug ?? "x"}`;
  return (
    <svg viewBox="0 0 320 160" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
      </defs>
      <rect width="320" height="160" fill={`url(#${gradId})`} />
      <circle cx="70" cy="35" r="55" fill="white" opacity="0.08" />
      <circle cx="260" cy="130" r="75" fill="white" opacity="0.06" />
      <foreignObject x="136" y="46" width="48" height="48">
        <div style={{ width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon color="white" strokeWidth={1.75} size={30} opacity={0.9} />
        </div>
      </foreignObject>
    </svg>
  );
}
