import { useState, useEffect, type FormEvent } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useAsync } from "@/hooks/useAsync";
import { categoriesService } from "@/services/categoriesService";
import { useToast } from "@/context/ToastContext";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { LoadingSkeleton, EmptyState, ErrorState } from "@/components/ui/States";
import type { Category } from "@/types";

const emptyForm = { name: "", description: "" };

export function AdminCategoriesPage() {
  const { showToast } = useToast();
  const { data: categories, isLoading, error, reload } = useAsync(() => categoriesService.list(), []);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [isSaving, setIsSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);

  useEffect(() => {
    setForm(editing ? { name: editing.name, description: editing.description ?? "" } : emptyForm);
  }, [editing, formOpen]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      if (editing) {
        await categoriesService.update(editing.id, form);
        showToast("تم تحديث التصنيف بنجاح (محاكاة)");
      } else {
        await categoriesService.create(form);
        showToast("تمت إضافة التصنيف بنجاح (محاكاة)");
      }
      setFormOpen(false);
      reload();
    } catch {
      showToast("تعذّر الحفظ", "error");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await categoriesService.remove(deleteTarget.id);
    showToast(`تم حذف "${deleteTarget.name}" (محاكاة)`);
    setDeleteTarget(null);
    reload();
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-headline-lg font-bold text-on-surface">إدارة التصنيفات</h1>
          <p className="mt-1 text-body-md text-on-surface-variant">تصنيفات المقالات المستخدمة عبر المنصة.</p>
        </div>
        <Button
          icon={<Plus className="h-4 w-4" />}
          onClick={() => {
            setEditing(null);
            setFormOpen(true);
          }}
        >
          إضافة تصنيف
        </Button>
      </div>

      {isLoading && <LoadingSkeleton rows={3} />}
      {error && <ErrorState onRetry={reload} />}
      {categories && categories.length === 0 && <EmptyState />}

      {categories && categories.length > 0 && (
        <Card padded={false}>
          <table className="w-full text-start">
            <thead>
              <tr className="border-b border-outline-variant/60 text-label-md font-bold text-on-surface-variant">
                <th className="px-5 py-3">اسم التصنيف</th>
                <th className="px-2 py-3">الوصف</th>
                <th className="px-2 py-3">الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((c, i) => (
                <tr key={c.id} className={`border-b border-outline-variant/40 last:border-0 ${i % 2 === 1 ? "bg-surface-container-low/40" : ""}`}>
                  <td className="px-5 py-3 text-body-md font-medium text-on-surface">{c.name}</td>
                  <td className="px-2 py-3 text-body-md text-on-surface-variant">{c.description ?? "—"}</td>
                  <td className="px-2 py-3">
                    <div className="flex items-center gap-1">
                      <button
                        aria-label="تعديل"
                        onClick={() => {
                          setEditing(c);
                          setFormOpen(true);
                        }}
                        className="flex h-8 w-8 items-center justify-center rounded-md text-on-surface-variant hover:bg-surface-container-low"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        aria-label="حذف"
                        onClick={() => setDeleteTarget(c)}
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
        </Card>
      )}

      <Modal isOpen={formOpen} onClose={() => setFormOpen(false)} title={editing ? "تعديل التصنيف" : "إضافة تصنيف"} size="sm">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input id="c-name" label="اسم التصنيف" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required />
          <Input
            id="c-desc"
            label="الوصف (اختياري)"
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
          />
          <div className="mt-2 flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => setFormOpen(false)}>
              إلغاء
            </Button>
            <Button type="submit" isLoading={isSaving}>
              {editing ? "حفظ" : "إضافة"}
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="تأكيد الحذف"
        footer={
          <>
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>
              إلغاء
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              حذف
            </Button>
          </>
        }
      >
        هل أنت متأكد من حذف "{deleteTarget?.name}"؟
      </Modal>
    </div>
  );
}
