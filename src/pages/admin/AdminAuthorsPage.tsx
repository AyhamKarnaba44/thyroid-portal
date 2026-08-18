import { useState, useEffect, type FormEvent } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useAsync } from "@/hooks/useAsync";
import { authorsService } from "@/services/authorsService";
import { useToast } from "@/context/ToastContext";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { LoadingSkeleton, EmptyState, ErrorState } from "@/components/ui/States";
import type { Author } from "@/types";

const emptyForm = { name: "", title: "", bio: "" };

export function AdminAuthorsPage() {
  const { showToast } = useToast();
  const { data: authors, isLoading, error, reload } = useAsync(() => authorsService.list(), []);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Author | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [isSaving, setIsSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Author | null>(null);

  useEffect(() => {
    setForm(editing ? { name: editing.name, title: editing.title ?? "", bio: editing.bio ?? "" } : emptyForm);
  }, [editing, formOpen]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      if (editing) {
        await authorsService.update(editing.id, form);
        showToast("تم تحديث بيانات الكاتب بنجاح (محاكاة)");
      } else {
        await authorsService.create(form);
        showToast("تمت إضافة الكاتب بنجاح (محاكاة)");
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
    await authorsService.remove(deleteTarget.id);
    showToast(`تم حذف "${deleteTarget.name}" (محاكاة)`);
    setDeleteTarget(null);
    reload();
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-headline-lg font-bold text-on-surface">الكتاب والأطباء</h1>
          <p className="mt-1 text-body-md text-on-surface-variant">إدارة الأطباء والمختصين الذين يكتبون المحتوى الطبي.</p>
        </div>
        <Button
          icon={<Plus className="h-4 w-4" />}
          onClick={() => {
            setEditing(null);
            setFormOpen(true);
          }}
        >
          إضافة كاتب
        </Button>
      </div>

      {isLoading && <LoadingSkeleton rows={3} />}
      {error && <ErrorState onRetry={reload} />}
      {authors && authors.length === 0 && <EmptyState />}

      {authors && authors.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {authors.map((a) => (
            <Card key={a.id}>
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-fixed text-label-md font-semibold text-on-primary-fixed">
                  {a.name.replace("د. ", "").charAt(0)}
                </div>
                <div className="flex gap-1">
                  <button
                    aria-label="تعديل"
                    onClick={() => {
                      setEditing(a);
                      setFormOpen(true);
                    }}
                    className="flex h-8 w-8 items-center justify-center rounded-md text-on-surface-variant hover:bg-surface-container-low"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    aria-label="حذف"
                    onClick={() => setDeleteTarget(a)}
                    className="flex h-8 w-8 items-center justify-center rounded-md text-error hover:bg-error-container"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <h3 className="mt-3 text-body-lg font-semibold text-on-surface">{a.name}</h3>
              <p className="text-label-md text-on-surface-variant">{a.title}</p>
            </Card>
          ))}
        </div>
      )}

      <Modal isOpen={formOpen} onClose={() => setFormOpen(false)} title={editing ? "تعديل بيانات الكاتب" : "إضافة كاتب"} size="sm">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input id="a-name" label="الاسم" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required />
          <Input id="a-title" label="المسمى الوظيفي" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
          <div className="flex flex-col gap-1.5">
            <label htmlFor="a-bio" className="text-label-md font-medium text-on-surface-variant">
              نبذة مختصرة
            </label>
            <textarea
              id="a-bio"
              value={form.bio}
              onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
              rows={3}
              className="w-full rounded-md border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-body-md focus:border-secondary focus:outline-none"
            />
          </div>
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
