import type { ReactNode } from "react";
import type { ArticleStatus } from "@/types";

type Tone = "success" | "warning" | "error" | "neutral" | "primary" | "secondary";

const toneClasses: Record<Tone, string> = {
  success: "bg-success-container text-on-success-container",
  warning: "bg-warning-container text-on-warning-container",
  error: "bg-error-container text-on-error-container",
  neutral: "bg-surface-container-high text-on-surface-variant",
  primary: "bg-primary-fixed text-on-primary-fixed",
  secondary: "bg-secondary-container text-on-secondary-container",
};

export function StatusChip({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-label-sm font-medium ${toneClasses[tone]}`}>
      {children}
    </span>
  );
}

const articleStatusMap: Record<ArticleStatus, { label: string; tone: Tone }> = {
  published: { label: "منشور", tone: "success" },
  draft: { label: "مسودة", tone: "neutral" },
  review: { label: "قيد المراجعة", tone: "warning" },
};

export function ArticleStatusChip({ status }: { status: ArticleStatus }) {
  const { label, tone } = articleStatusMap[status];
  return <StatusChip tone={tone}>{label}</StatusChip>;
}
