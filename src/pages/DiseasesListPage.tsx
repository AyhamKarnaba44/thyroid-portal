import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, ChevronLeft } from "lucide-react";
import { DiseaseCard } from "@/components/common/DiseaseCard";
import { CardGridSkeleton, EmptyState, ErrorState } from "@/components/ui/States";
import { Pagination } from "@/components/ui/Pagination";
import { useAsync } from "@/hooks/useAsync";
import { diseasesService } from "@/services/diseasesService";
import type { DiseaseCategory } from "@/types";

const categoryOptions: { value: DiseaseCategory | "all"; label: string }[] = [
  { value: "all", label: "جميع الأمراض" },
  { value: "hypothyroidism", label: "قصور الغدة" },
  { value: "hyperthyroidism", label: "فرط نشاط الغدة" },
  { value: "autoimmune", label: "أمراض المناعة الذاتية" },
  { value: "nodules", label: "العقيدات والأورام" },
  { value: "other", label: "أمراض أخرى" },
];

const PAGE_SIZE = 6;

export function DiseasesListPage() {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("q") ?? "");
  const [category, setCategory] = useState<DiseaseCategory | "all">("all");
  const [page, setPage] = useState(1);

  const { data, isLoading, error, reload } = useAsync(
    () => diseasesService.list({ search, category, page, pageSize: PAGE_SIZE }),
    [search, category, page]
  );

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 md:px-8">
      <nav className="mb-4 flex items-center gap-1.5 text-label-md text-on-surface-variant" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-primary">
          الرئيسية
        </Link>
        <ChevronLeft className="h-3.5 w-3.5" />
        <span className="text-on-surface">الأمراض</span>
      </nav>

      <div className="mb-8">
        <h1 className="text-headline-lg font-bold text-on-surface">أمراض الغدة الدرقية</h1>
        <p className="mt-2 text-body-md text-on-surface-variant">
          دليل شامل يغطي مختلف الحالات المرضية التي تصيب الغدة الدرقية، أسبابها، أعراضها، وأحدث طرق التشخيص والعلاج
          المتوفرة.
        </p>
      </div>

      <div className="relative mb-5 max-w-md">
        <Search className="pointer-events-none absolute inset-y-0 end-4 my-auto h-4 w-4 text-outline" />
        <input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          type="search"
          placeholder="ابحث عن مرض..."
          className="h-12 w-full rounded-md border border-outline-variant bg-surface-container-lowest pe-11 ps-4 text-body-md focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
        />
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        {categoryOptions.map((opt) => (
          <button
            key={opt.value}
            onClick={() => {
              setCategory(opt.value);
              setPage(1);
            }}
            className={`rounded-full px-4 py-2 text-label-md font-medium transition-colors ${
              category === opt.value
                ? "bg-primary text-on-primary"
                : "bg-surface-container-lowest text-on-surface-variant border border-outline-variant hover:bg-surface-container-low"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {isLoading && <CardGridSkeleton />}
      {error && <ErrorState onRetry={reload} />}
      {data && data.items.length === 0 && <EmptyState />}
      {data && data.items.length > 0 && (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((disease) => (
              <DiseaseCard key={disease.id} disease={disease} showCover />
            ))}
          </div>
          <div className="mt-8">
            <Pagination page={page} pageSize={PAGE_SIZE} total={data.total} onPageChange={setPage} />
          </div>
        </>
      )}
    </div>
  );
}
