import { useState, useEffect, type FormEvent } from "react";
import { Plus, Pencil, Trash2, Search } from "lucide-react";
import { useAsync } from "@/hooks/useAsync";
import { diseasesService } from "@/services/diseasesService";
import { useToast } from "@/context/ToastContext";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { LoadingSkeleton, EmptyState, ErrorState } from "@/components/ui/States";
import { resolveIcon } from "@/lib/iconMap";
import type { Disease, DiseaseCategory } from "@/types";

const categoryLabels: Record<DiseaseCategory, string> = {
  hypothyroidism: "قصور الغدة",
  hyperthyroidism: "فرط نشاط الغدة",
  autoimmune: "مناعة ذاتية",
  nodules: "عقيدات وأورام",
  other: "أخرى",
};

const emptyForm = { name: "", summary: "", description: "", category: "other" as DiseaseCategory, iconName: "activity" };

export function AdminDiseasesPage() {
  const { showToast } = useToast();
  const [search, setSearch] = useState("");
  const { data: diseases, isLoading, error, reload } = useAsync(() => diseasesService.listAll(), []);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Disease | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [isSaving, setIsSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Disease | null>(null);

  useEffect(() => {
    setForm(
      editing
        ? { name: editing.name, summary: editing.summary, description: editing.description, category: editing.category, iconName: editing.iconName }
        : emptyForm
    );
  }, [editing, formOpen]);

  const filtered = diseases?.filter((d) => d.name.toLowerCase().includes(search.toLowerCase()));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      if (editing) {
        await diseasesService.update(editing.id, form);
        showToast("تم تحديث المرض بنجاح (محاكاة)");
      } else {
        await diseasesService.create({ ...form, relatedSymptomIds: [] });
        showToast("تمت إضافة المرض بنجاح (محاكاة)");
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
    await diseasesService.remove(deleteTarget.id);
    showToast(`تم حذف "${deleteTarget.name}" (محاكاة)`);
    setDeleteTarget(null);
    reload();
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-headline-lg font-bold text-on-surface">إدارة الأمراض</h1>
          <p className="mt-1 text-body-md text-on-surface-variant">أضف وحرر ونظّم قائمة أمراض الغدة الدرقية.</p>
        </div>
        <Button
          icon={<Plus className="h-4 w-4" />}
          onClick={() => {
            setEditing(null);
            setFormOpen(true);
          }}
        >
          إضافة مرض جديد
        </Button>
      </div>

      <div className="relative mb-4 max-w-sm">
        <Search className="pointer-events-none absolute inset-y-0 end-3 my-auto h-4 w-4 text-outline" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="search"
          placeholder="ابحث في الأمراض..."
          className="h-11 w-full rounded-md border border-outline-variant bg-surface-container-lowest pe-10 ps-4 text-body-md focus:border-secondary focus:outline-none"
        />
      </div>

      {isLoading && <LoadingSkeleton rows={3} />}
      {error && <ErrorState onRetry={reload} />}
      {filtered && filtered.length === 0 && <EmptyState />}

      {filtered && filtered.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((d) => {
            const Icon = resolveIcon(d.iconName);
            return (
              <Card key={d.id}>
                <div className="flex items-start justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="flex gap-1">
                    <button
                      aria-label="تعديل"
                      onClick={() => {
                        setEditing(d);
                        setFormOpen(true);
                      }}
                      className="flex h-8 w-8 items-center justify-center rounded-md text-on-surface-variant hover:bg-surface-container-low"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      aria-label="حذف"
                      onClick={() => setDeleteTarget(d)}
                      className="flex h-8 w-8 items-center justify-center rounded-md text-error hover:bg-error-container"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <h3 className="mt-3 text-body-lg font-semibold text-on-surface">{d.name}</h3>
                <p className="mt-1 text-label-md text-on-surface-variant">{categoryLabels[d.category]}</p>
              </Card>
            );
          })}
        </div>
      )}

      <Modal
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        title={editing ? "تعديل المرض" : "إضافة مرض جديد"}
        size="md"
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input id="d-name" label="اسم المرض" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required />
          <Input
            id="d-summary"
            label="ملخص قصير"
            value={form.summary}
            onChange={(e) => setForm((f) => ({ ...f, summary: e.target.value }))}
            required
          />
          <div className="flex flex-col gap-1.5">
            <label htmlFor="d-desc" className="text-label-md font-medium text-on-surface-variant">
              الوصف الكامل
            </label>
            <textarea
              id="d-desc"
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              rows={4}
              required
              className="w-full rounded-md border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-body-md focus:border-secondary focus:outline-none"
            />
          </div>
          <Select
            label="الفئة"
            options={Object.entries(categoryLabels).map(([value, label]) => ({ value, label }))}
            value={form.category}
            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as DiseaseCategory }))}
          />
          <div className="mt-2 flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => setFormOpen(false)}>
              إلغاء
            </Button>
            <Button type="submit" isLoading={isSaving}>
              {editing ? "حفظ التعديلات" : "إضافة"}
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
        هل أنت متأكد من حذف "{deleteTarget?.name}"؟ هذا الإجراء محاكاة داخل الواجهة فقط.
      </Modal>
    </div>
  );
}
