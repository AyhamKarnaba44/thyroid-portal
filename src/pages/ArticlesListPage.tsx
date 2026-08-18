import { useState } from "react";
import { Search } from "lucide-react";
import { useAsync } from "@/hooks/useAsync";
import { articlesService } from "@/services/articlesService";
import { authorsService } from "@/services/authorsService";
import { categoriesService } from "@/services/categoriesService";
import { CardGridSkeleton, EmptyState, ErrorState } from "@/components/ui/States";
import { Pagination } from "@/components/ui/Pagination";
import { ArticleCard } from "@/components/common/ArticleCard";
import { FeaturedArticleCard } from "@/components/common/FeaturedArticleCard";
import { NewsletterCard } from "@/components/common/NewsletterCard";

const PAGE_SIZE = 6;

export function ArticlesListPage() {
  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState<string>("all");
  const [page, setPage] = useState(1);

  const { data: authors } = useAsync(() => authorsService.list(), []);
  const { data: categories } = useAsync(() => categoriesService.list(), []);
  const { data: featured } = useAsync(() => articlesService.getFeatured(), []);
  const { data, isLoading, error, reload } = useAsync(
    () => articlesService.list({ search, status: "published", categoryId, page, pageSize: PAGE_SIZE }),
    [search, categoryId, page]
  );

  const authorById = (id: string) => authors?.find((a) => a.id === id);
  const categoryById = (id: string) => categories?.find((c) => c.id === id);

  // Exclude the featured article from the regular grid when no filters are active
  // (it's already shown prominently at the top), matching the Stitch layout.
  const gridItems = data?.items.filter((a) => !(a.id === featured?.id && !search && categoryId === "all")) ?? [];

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 md:px-8">
      <div className="mb-8 text-center">
        <span className="text-label-sm font-medium text-on-surface-variant">تأليف مستمر</span>
        <h1 className="mt-1 text-headline-lg font-bold text-on-surface">المقالات الطبية</h1>
        <p className="mx-auto mt-2 max-w-xl text-body-md text-on-surface-variant">
          اكتشف أحدث المعلومات والنصائح الصحية الموثوقة حول أمراض الغدة الدرقية، مكتوبة ومراجعة من قبل نخبة من
          الأطباء المختصين.
        </p>
      </div>

      <div className="relative mx-auto mb-8 max-w-xl">
        <Search className="pointer-events-none absolute inset-y-0 end-4 my-auto h-4 w-4 text-outline" />
        <input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          type="search"
          placeholder="ابحث في المقالات..."
          className="h-12 w-full rounded-md border border-outline-variant bg-surface-container-lowest pe-11 ps-4 text-body-md focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
        />
      </div>

      <div className="mb-10 flex flex-wrap justify-center gap-2">
        <button
          onClick={() => {
            setCategoryId("all");
            setPage(1);
          }}
          className={`rounded-full px-4 py-2 text-label-md font-medium transition-colors ${
            categoryId === "all"
              ? "bg-primary text-on-primary"
              : "border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low"
          }`}
        >
          الكل
        </button>
        {categories?.map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              setCategoryId(cat.id);
              setPage(1);
            }}
            className={`rounded-full px-4 py-2 text-label-md font-medium transition-colors ${
              categoryId === cat.id
                ? "bg-primary text-on-primary"
                : "border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {featured && !search && categoryId === "all" && page === 1 && (
        <FeaturedArticleCard article={featured} author={authorById(featured.authorId)} category={categoryById(featured.categoryId)} />
      )}

      {isLoading && <CardGridSkeleton />}
      {error && <ErrorState onRetry={reload} />}
      {data && gridItems.length === 0 && (
        <EmptyState title="لا توجد مقالات مطابقة" description="جرّب تعديل كلمة البحث أو اختيار تصنيف مختلف." />
      )}

      {data && gridItems.length > 0 && (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gridItems.map((article, i) => (
              <ArticleCard
                key={article.id}
                article={article}
                author={authorById(article.authorId)}
                category={categoryById(article.categoryId)}
                seed={i}
              />
            ))}
            {page === 1 && <NewsletterCard />}
          </div>
          <div className="mt-8">
            <Pagination page={page} pageSize={PAGE_SIZE} total={data.total} onPageChange={setPage} />
          </div>
        </>
      )}
    </div>
  );
}
