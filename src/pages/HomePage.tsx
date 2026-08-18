import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, BookOpen, ArrowLeft, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { DiseaseCard } from "@/components/common/DiseaseCard";
import { CardGridSkeleton, ErrorState } from "@/components/ui/States";
import { useAsync } from "@/hooks/useAsync";
import { diseasesService } from "@/services/diseasesService";

export function HomePage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const { data: diseases, isLoading, error, reload } = useAsync(() => diseasesService.listAll(), []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(query.trim() ? `/diseases?q=${encodeURIComponent(query.trim())}` : "/diseases");
  };

  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-[1200px] px-4 pt-10 md:px-8 md:pt-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary-container px-3 py-1 text-label-sm font-medium text-on-secondary-container">
              <ShieldCheck className="h-3.5 w-3.5" />
              معلومات طبية موثوقة ومبسّطة
            </span>
            <h1 className="mt-4 text-headline-xl font-bold text-on-surface">
              افهم صحة الغدة الدرقية بشكل أفضل
            </h1>
            <p className="mt-4 text-body-lg text-on-surface-variant">
              وجهتك الأولى للمعلومات الدقيقة حول أمراض الغدة الدرقية، أعراضها، وأحدث المقالات الطبية. مصممة لتثقيف
              وتمكين المرضى في العالم العربي.
            </p>

            <form onSubmit={handleSearch} className="mt-6 flex max-w-md items-center gap-2">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute inset-y-0 end-4 my-auto h-4 w-4 text-outline" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  type="search"
                  placeholder="ابحث عن مرض أو عرض..."
                  className="h-12 w-full rounded-md border border-outline-variant bg-surface-container-lowest pe-11 ps-4 text-body-md focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                />
              </div>
              <Button type="submit" variant="secondary">
                بحث
              </Button>
            </form>

            <div className="mt-4 flex flex-wrap gap-3">
              <Button variant="outline" icon={<BookOpen className="h-4 w-4" />}>
                اقرأ المقالات
              </Button>
              <Button
                variant="primary"
                icon={<ArrowLeft className="h-4 w-4" />}
                onClick={() => navigate("/diseases")}
              >
                استكشف أمراض الغدة
              </Button>
            </div>
          </div>

          <div className="order-1 flex justify-center lg:order-2">
            <div className="flex aspect-square w-full max-w-md items-center justify-center rounded-xl bg-gradient-to-br from-surface-container-high to-secondary-container/40">
              <svg viewBox="0 0 200 200" className="h-40 w-40 text-primary" fill="none" aria-hidden>
                <path
                  d="M100 20c-16 18-38 25-56 18C34 60 38 92 60 110c-8 19-3 39 12 50 8-12 18-17 28-17s20 5 28 17c15-11 20-31 12-50 22-18 26-50 16-72-18 7-38 0-56-18Z"
                  fill="currentColor"
                  opacity="0.9"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Popular diseases */}
      <section className="mx-auto max-w-[1200px] px-4 py-16 md:px-8 md:py-20">
        <div className="mb-8 text-center">
          <h2 className="text-headline-lg font-bold text-on-surface">أشهر أمراض الغدة الدرقية</h2>
          <p className="mt-2 text-body-md text-on-surface-variant">
            تعرف على الحالات الشائعة التي تصيب الغدة الدرقية وكيفية تأثيرها على وظائف الجسم المختلفة.
          </p>
        </div>

        {isLoading && <CardGridSkeleton />}
        {error && <ErrorState onRetry={reload} />}
        {diseases && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {diseases.map((disease) => (
              <DiseaseCard key={disease.id} disease={disease} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
