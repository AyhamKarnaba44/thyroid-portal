import {
  ShieldAlert,
  TrendingUp,
  TrendingDown,
  Eye,
  ScatterChart,
  Activity,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  "shield-alert": ShieldAlert,
  "trending-up": TrendingUp,
  "trending-down": TrendingDown,
  eye: Eye,
  "scatter-chart": ScatterChart,
  activity: Activity,
};

export function resolveIcon(name: string): LucideIcon {
  return iconMap[name] ?? Activity;
}
