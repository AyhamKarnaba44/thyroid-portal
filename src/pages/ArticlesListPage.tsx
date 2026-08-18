import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Calendar, Eye } from "lucide-react";
import { useAsync } from "@/hooks/useAsync";
import { articlesService } from "@/services/articlesService";
import { authorsService } from "@/services/authorsService";
import { formatArabicDate } from "@/lib/formatDate";
import { CardGridSkeleton, EmptyState, ErrorState } from "@/components/ui/States";
import { Pagination } from "@/components/ui/Pagination";
import { Card } from "@/components/ui/Card";

const PAGE_SIZE = 6;

export function ArticlesListPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const { data: authors } = useAsync(() => authorsService.list(), []);
  const { data, isLoading, error, reload } = useAsync(
    () => articlesService.list({ search, status: "published", page, pageSize: PAGE_SIZE }),
    [search, page]
  );

  const authorName = (id: string) => authors?.find((a) => a.id === id)?.name ?? "";

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 md:px-8">
      <div className="mb-8">
        <h1 className="text-headline-lg font-bold text-on-surface">المقالات الطبية</h1>
        <p className="mt-2 text-body-md text-on-surface-variant">
          مقالات موثوقة يكتبها أطباء ومختصون حول صحة الغدة الدرقية والتغذية ونمط الحياة.
        </p>
      </div>

      <div className="relative mb-8 max-w-md">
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

      {isLoading && <CardGridSkeleton />}
      {error && <ErrorState onRetry={reload} />}
      {data && data.items.length === 0 && <EmptyState title="لا توجد مقالات منشورة بعد" description="عد لاحقاً لمزيد من المحتوى الطبي." />}

      {data && data.items.length > 0 && (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((article) => (
              <Link key={article.id} to={`/articles/${article.slug}`}>
                <Card hover className="flex h-full flex-col">
                  <h3 className="text-headline-md font-semibold text-on-surface">{article.title}</h3>
                  <p className="mt-2 flex-1 text-body-md text-on-surface-variant">{article.excerpt}</p>
                  <div className="mt-4 flex items-center justify-between text-label-sm text-on-surface-variant">
                    <span>{authorName(article.authorId)}</span>
                    <span className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Eye className="h-3.5 w-3.5" />
                        {article.views}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {article.publishedAt && formatArabicDate(article.publishedAt)}
                      </span>
                    </span>
                  </div>
                </Card>
              </Link>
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
