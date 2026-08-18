import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { Select } from "@/components/ui/Select";
import { DiseaseCard } from "@/components/common/DiseaseCard";
import { CardGridSkeleton, EmptyState, ErrorState } from "@/components/ui/States";
import { Pagination } from "@/components/ui/Pagination";
import { useAsync } from "@/hooks/useAsync";
import { diseasesService } from "@/services/diseasesService";
import type { DiseaseCategory } from "@/types";

const categoryOptions: { value: DiseaseCategory | "all"; label: string }[] = [
  { value: "all", label: "جميع الفئات" },
  { value: "hypothyroidism", label: "قصور الغدة" },
  { value: "hyperthyroidism", label: "فرط نشاط الغدة" },
  { value: "autoimmune", label: "مناعة ذاتية" },
  { value: "nodules", label: "عقيدات وأورام" },
  { value: "other", label: "أخرى" },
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
      <div className="mb-8">
        <h1 className="text-headline-lg font-bold text-on-surface">دليل أمراض الغدة الدرقية</h1>
        <p className="mt-2 text-body-md text-on-surface-variant">
          استكشف قائمة شاملة بأمراض الغدة الدرقية الشائعة، أسبابها، وكيفية التعامل معها.
        </p>
      </div>

      <div className="mb-8 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute inset-y-0 end-4 my-auto h-4 w-4 text-outline" />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            type="search"
            placeholder="ابحث في الأمراض..."
            className="h-12 w-full rounded-md border border-outline-variant bg-surface-container-lowest pe-11 ps-4 text-body-md focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
          />
        </div>
        <div className="sm:w-56">
          <Select
            options={categoryOptions}
            value={category}
            onChange={(e) => {
              setCategory(e.target.value as DiseaseCategory | "all");
              setPage(1);
            }}
          />
        </div>
      </div>

      {isLoading && <CardGridSkeleton />}
      {error && <ErrorState onRetry={reload} />}
      {data && data.items.length === 0 && <EmptyState />}
      {data && data.items.length > 0 && (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((disease) => (
              <DiseaseCard key={disease.id} disease={disease} />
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
