import { ChevronRight, ChevronLeft } from "lucide-react";

interface PaginationProps {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ page, pageSize, total, onPageChange }: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1
  );

  return (
    <div className="flex items-center justify-between gap-4 text-label-md text-on-surface-variant">
      <span>
        عرض {Math.min((page - 1) * pageSize + 1, total)} إلى {Math.min(page * pageSize, total)} من {total} عنصر
      </span>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page === 1}
          aria-label="الصفحة السابقة"
          className="flex h-8 w-8 items-center justify-center rounded-md border border-outline-variant disabled:opacity-40"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
        {pages.map((p, i) => (
          <span key={p} className="flex items-center">
            {i > 0 && pages[i - 1] !== p - 1 && <span className="px-1">…</span>}
            <button
              onClick={() => onPageChange(p)}
              aria-current={p === page ? "page" : undefined}
              className={`flex h-8 w-8 items-center justify-center rounded-md text-label-md ${
                p === page ? "bg-primary text-on-primary" : "border border-outline-variant hover:bg-surface-container-low"
              }`}
            >
              {p}
            </button>
          </span>
        ))}
        <button
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          disabled={page === totalPages}
          aria-label="الصفحة التالية"
          className="flex h-8 w-8 items-center justify-center rounded-md border border-outline-variant disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
