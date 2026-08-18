import type { ReactNode } from "react";
import { Inbox, AlertTriangle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function EmptyState({
  title = "لا توجد نتائج",
  description = "لم نجد أي عناصر مطابقة لبحثك. جرّب تعديل الفلاتر أو كلمة البحث.",
  icon,
  action,
}: {
  title?: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-outline-variant bg-surface-container-low px-6 py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-surface-container-high text-on-surface-variant">
        {icon ?? <Inbox className="h-6 w-6" />}
      </div>
      <h3 className="text-headline-md font-semibold text-on-surface">{title}</h3>
      <p className="max-w-sm text-body-md text-on-surface-variant">{description}</p>
      {action}
    </div>
  );
}

export function ErrorState({
  title = "حدث خطأ غير متوقع",
  description = "تعذّر تحميل البيانات. يرجى المحاولة مرة أخرى.",
  onRetry,
}: {
  title?: string;
  description?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-error-container bg-error-container/40 px-6 py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-error-container text-on-error-container">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <h3 className="text-headline-md font-semibold text-on-surface">{title}</h3>
      <p className="max-w-sm text-body-md text-on-surface-variant">{description}</p>
      {onRetry && (
        <Button variant="outline" size="sm" icon={<RefreshCw className="h-4 w-4" />} onClick={onRetry}>
          إعادة المحاولة
        </Button>
      )}
    </div>
  );
}

export function LoadingSkeleton({ rows = 3, className = "" }: { rows?: number; className?: string }) {
  return (
    <div className={`animate-pulse space-y-4 ${className}`} role="status" aria-label="جاري التحميل">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-24 rounded-lg bg-surface-container-high" />
      ))}
    </div>
  );
}

export function CardGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="جاري التحميل">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="animate-pulse rounded-lg border border-outline-variant/60 bg-surface-container-lowest p-6">
          <div className="mb-4 h-10 w-10 rounded-full bg-surface-container-high" />
          <div className="mb-2 h-5 w-2/3 rounded bg-surface-container-high" />
          <div className="mb-1 h-4 w-full rounded bg-surface-container-high" />
          <div className="h-4 w-5/6 rounded bg-surface-container-high" />
        </div>
      ))}
    </div>
  );
}
