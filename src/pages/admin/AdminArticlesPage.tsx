import { useState } from "react";
import { Plus, Search, Pencil, Trash2, Eye } from "lucide-react";
import { useAsync } from "@/hooks/useAsync";
import { articlesService } from "@/services/articlesService";
import { categoriesService } from "@/services/categoriesService";
import { authorsService } from "@/services/authorsService";
import { useToast } from "@/context/ToastContext";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { Card } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
import { Pagination } from "@/components/ui/Pagination";
import { ArticleStatusChip } from "@/components/ui/StatusChip";
import { LoadingSkeleton, EmptyState, ErrorState } from "@/components/ui/States";
import { ArticleFormModal } from "@/components/admin/ArticleFormModal";
import { formatArabicDate, formatNumber } from "@/lib/formatDate";
import { ArticleCoverArt } from "@/components/common/ArticleCoverArt";
import { CoverImage } from "@/components/common/CoverImage";
import { articleImages } from "@/assets/images/articles";
import type { Article, ArticleStatus } from "@/types";

const PAGE_SIZE = 8;

export function AdminArticlesPage() {
  const { showToast } = useToast();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<ArticleStatus | "all">("all");
  const [categoryId, setCategoryId] = useState<string>("all");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Article | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Article | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const { data: categories } = useAsync(() => categoriesService.list(), []);
  const { data: authors } = useAsync(() => authorsService.list(), []);
  const {
    data,
    isLoading,
    error,
    reload,
  } = useAsync(() => articlesService.list({ search, status, categoryId, page, pageSize: PAGE_SIZE }), [search, status, categoryId, page]);

  const authorName = (id: string) => authors?.find((a) => a.id === id)?.name ?? "—";
  const categoryName = (id: string) => categories?.find((c) => c.id === id)?.name ?? "—";

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (!data) return;
    setSelected((prev) => (prev.size === data.items.length ? new Set() : new Set(data.items.map((a) => a.id))));
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await articlesService.remove(deleteTarget.id);
      showToast(`تم حذف مقال "${deleteTarget.title}" (محاكاة — لم يُحفظ في قاعدة بيانات حقيقية)`);
      setDeleteTarget(null);
      reload();
    } catch {
      showToast("تعذّر حذف المقال", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleBulkDelete = async () => {
    await articlesService.removeMany([...selected]);
    showToast(`تم حذف ${selected.size} مقال (محاكاة)`);
    setSelected(new Set());
    reload();
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-headline-lg font-bold text-on-surface">إدارة المقالات</h1>
          <p className="mt-1 text-body-md text-on-surface-variant">قم بإدارة، تحرير، ونشر المقالات الطبية.</p>
        </div>
        <Button
          icon={<Plus className="h-4 w-4" />}
          onClick={() => {
            setEditing(null);
            setFormOpen(true);
          }}
        >
          إضافة مقال جديد
        </Button>
      </div>

      <Card padded={false} className="mb-6">
        <div className="flex flex-col gap-3 border-b border-outline-variant/60 p-4 sm:flex-row">
          <Select
            className="sm:w-48"
            options={[{ value: "all", label: "جميع الكتاب" }, ...(authors?.map((a) => ({ value: a.id, label: a.name })) ?? [])]}
            value="all"
            onChange={() => {}}
          />
          <Select
            className="sm:w-48"
            options={[{ value: "all", label: "جميع التصنيفات" }, ...(categories?.map((c) => ({ value: c.id, label: c.name })) ?? [])]}
            value={categoryId}
            onChange={(e) => {
              setCategoryId(e.target.value);
              setPage(1);
            }}
          />
          <Select
            className="sm:w-48"
            options={[
              { value: "all", label: "جميع الحالات" },
              { value: "published", label: "منشور" },
              { value: "draft", label: "مسودة" },
              { value: "review", label: "قيد المراجعة" },
            ]}
            value={status}
            onChange={(e) => {
              setStatus(e.target.value as ArticleStatus | "all");
              setPage(1);
            }}
          />
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute inset-y-0 end-3 my-auto h-4 w-4 text-outline" />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              type="search"
              placeholder="البحث في المقالات..."
              className="h-12 w-full rounded-md border border-outline-variant bg-surface-container-lowest pe-10 ps-4 text-body-md focus:border-secondary focus:outline-none"
            />
          </div>
        </div>

        {selected.size > 0 && (
          <div className="flex items-center justify-between bg-primary-fixed px-4 py-2.5 text-label-md text-on-primary-fixed">
            <span>تم تحديد {selected.size} عنصر</span>
            <Button size="sm" variant="danger" icon={<Trash2 className="h-3.5 w-3.5" />} onClick={handleBulkDelete}>
              حذف المحدد
            </Button>
          </div>
        )}

        {isLoading && (
          <div className="p-6">
            <LoadingSkeleton rows={4} />
          </div>
        )}
        {error && (
          <div className="p-6">
            <ErrorState onRetry={reload} />
          </div>
        )}
        {data && data.items.length === 0 && (
          <div className="p-6">
            <EmptyState
              title="لا توجد مقالات"
              description="لم يتم العثور على مقالات مطابقة. جرّب تعديل الفلاتر أو أضف مقالاً جديداً."
              action={
                <Button size="sm" icon={<Plus className="h-4 w-4" />} onClick={() => setFormOpen(true)}>
                  إضافة مقال جديد
                </Button>
              }
            />
          </div>
        )}

        {data && data.items.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-start">
              <thead>
                <tr className="border-b border-outline-variant/60 text-label-md font-bold text-on-surface-variant">
                  <th className="w-10 px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selected.size === data.items.length}
                      onChange={toggleSelectAll}
                      aria-label="تحديد الكل"
                      className="h-4 w-4 rounded border-outline-variant accent-primary"
                    />
                  </th>
                  <th className="px-2 py-3">عنوان المقال</th>
                  <th className="px-2 py-3">التصنيف</th>
                  <th className="px-2 py-3">الكاتب</th>
                  <th className="px-2 py-3">الحالة</th>
                  <th className="px-2 py-3">المشاهدات</th>
                  <th className="px-2 py-3">تاريخ النشر</th>
                  <th className="px-2 py-3">الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((article, i) => (
                  <tr
                    key={article.id}
                    className={`border-b border-outline-variant/40 last:border-0 ${i % 2 === 1 ? "bg-surface-container-low/40" : ""}`}
                  >
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selected.has(article.id)}
                        onChange={() => toggleSelect(article.id)}
                        aria-label={`تحديد ${article.title}`}
                        className="h-4 w-4 rounded border-outline-variant accent-primary"
                      />
                    </td>
                    <td className="px-2 py-3 text-body-md font-medium text-on-surface">
                      <div className="flex items-center gap-3">
                        <span className="h-9 w-9 shrink-0 overflow-hidden rounded-md">
                          <CoverImage
                            src={articleImages[article.slug]}
                            alt={article.title}
                            fallback={<ArticleCoverArt seed={i} />}
                          />
                        </span>
                        {article.title}
                      </div>
                    </td>
                    <td className="px-2 py-3 text-body-md text-on-surface-variant">{categoryName(article.categoryId)}</td>
                    <td className="px-2 py-3 text-body-md text-on-surface-variant">{authorName(article.authorId)}</td>
                    <td className="px-2 py-3">
                      <ArticleStatusChip status={article.status} />
                    </td>
                    <td className="px-2 py-3 text-body-md text-on-surface-variant">
                      {article.views > 0 ? formatNumber(article.views) : "—"}
                    </td>
                    <td className="px-2 py-3 text-body-md text-on-surface-variant">
                      {article.publishedAt ? formatArabicDate(article.publishedAt) : "—"}
                    </td>
                    <td className="px-2 py-3">
                      <div className="flex items-center gap-1">
                        <button
                          aria-label="عرض"
                          className="flex h-8 w-8 items-center justify-center rounded-md text-on-surface-variant hover:bg-surface-container-low"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          aria-label="تعديل"
                          onClick={() => {
                            setEditing(article);
                            setFormOpen(true);
                          }}
                          className="flex h-8 w-8 items-center justify-center rounded-md text-on-surface-variant hover:bg-surface-container-low"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          aria-label="حذف"
                          onClick={() => setDeleteTarget(article)}
                          className="flex h-8 w-8 items-center justify-center rounded-md text-error hover:bg-error-container"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {data && data.items.length > 0 && (
          <div className="border-t border-outline-variant/60 p-4">
            <Pagination page={page} pageSize={PAGE_SIZE} total={data.total} onPageChange={setPage} />
          </div>
        )}
      </Card>

      <ArticleFormModal
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        article={editing}
        categories={categories ?? []}
        authors={authors ?? []}
        onSaved={() => {
          setFormOpen(false);
          reload();
        }}
      />

      <Modal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="تأكيد حذف المقال"
        footer={
          <>
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>
              إلغاء
            </Button>
            <Button variant="danger" isLoading={isDeleting} onClick={handleDelete}>
              حذف المقال
            </Button>
          </>
        }
      >
        هل أنت متأكد من حذف مقال "{deleteTarget?.title}"؟ هذا الإجراء محاكاة داخل الواجهة فقط ولن يتم حفظه في قاعدة بيانات حقيقية،
        لكن لا يمكن التراجع عنه خلال هذه الجلسة.
      </Modal>
    </div>
  );
}
