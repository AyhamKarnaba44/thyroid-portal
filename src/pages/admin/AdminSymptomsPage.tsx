import { useState, useEffect, type FormEvent } from "react";
import { Plus, Pencil, Trash2, Search } from "lucide-react";
import { useAsync } from "@/hooks/useAsync";
import { symptomsService } from "@/services/symptomsService";
import { useToast } from "@/context/ToastContext";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { LoadingSkeleton, EmptyState, ErrorState } from "@/components/ui/States";
import type { Symptom, SymptomGroup } from "@/types";

const groupLabels: Record<SymptomGroup, string> = {
  energy: "الطاقة والحالة العامة",
  weight: "تغيرات الوزن",
  mood: "المزاج والحالة النفسية",
  physical: "أعراض جسدية",
  other: "أعراض أخرى",
};

const emptyForm = { name: "", description: "", group: "other" as SymptomGroup, severity: "moderate" as "low" | "moderate" | "high" };

export function AdminSymptomsPage() {
  const { showToast } = useToast();
  const [search, setSearch] = useState("");
  const { data: symptoms, isLoading, error, reload } = useAsync(() => symptomsService.listAll(), []);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Symptom | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [isSaving, setIsSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Symptom | null>(null);

  useEffect(() => {
    setForm(
      editing
        ? { name: editing.name, description: editing.description, group: editing.group, severity: editing.severity ?? "moderate" }
        : emptyForm
    );
  }, [editing, formOpen]);

  const filtered = symptoms?.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      if (editing) {
        await symptomsService.update(editing.id, form);
        showToast("تم تحديث العرض بنجاح (محاكاة)");
      } else {
        await symptomsService.create({ ...form, relatedDiseaseIds: [] });
        showToast("تمت إضافة العرض بنجاح (محاكاة)");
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
    await symptomsService.remove(deleteTarget.id);
    showToast(`تم حذف "${deleteTarget.name}" (محاكاة)`);
    setDeleteTarget(null);
    reload();
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-headline-lg font-bold text-on-surface">إدارة الأعراض</h1>
          <p className="mt-1 text-body-md text-on-surface-variant">أضف وحرر ونظّم قائمة أعراض الغدة الدرقية.</p>
        </div>
        <Button
          icon={<Plus className="h-4 w-4" />}
          onClick={() => {
            setEditing(null);
            setFormOpen(true);
          }}
        >
          إضافة عرض جديد
        </Button>
      </div>

      <div className="relative mb-4 max-w-sm">
        <Search className="pointer-events-none absolute inset-y-0 end-3 my-auto h-4 w-4 text-outline" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="search"
          placeholder="ابحث في الأعراض..."
          className="h-11 w-full rounded-md border border-outline-variant bg-surface-container-lowest pe-10 ps-4 text-body-md focus:border-secondary focus:outline-none"
        />
      </div>

      {isLoading && <LoadingSkeleton rows={3} />}
      {error && <ErrorState onRetry={reload} />}
      {filtered && filtered.length === 0 && <EmptyState />}

      {filtered && filtered.length > 0 && (
        <Card padded={false}>
          <table className="w-full text-start">
            <thead>
              <tr className="border-b border-outline-variant/60 text-label-md font-bold text-on-surface-variant">
                <th className="px-5 py-3">اسم العرض</th>
                <th className="px-2 py-3">الفئة</th>
                <th className="px-2 py-3">الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s, i) => (
                <tr key={s.id} className={`border-b border-outline-variant/40 last:border-0 ${i % 2 === 1 ? "bg-surface-container-low/40" : ""}`}>
                  <td className="px-5 py-3 text-body-md font-medium text-on-surface">{s.name}</td>
                  <td className="px-2 py-3 text-body-md text-on-surface-variant">{groupLabels[s.group]}</td>
                  <td className="px-2 py-3">
                    <div className="flex items-center gap-1">
                      <button
                        aria-label="تعديل"
                        onClick={() => {
                          setEditing(s);
                          setFormOpen(true);
                        }}
                        className="flex h-8 w-8 items-center justify-center rounded-md text-on-surface-variant hover:bg-surface-container-low"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        aria-label="حذف"
                        onClick={() => setDeleteTarget(s)}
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

      <Modal isOpen={formOpen} onClose={() => setFormOpen(false)} title={editing ? "تعديل العرض" : "إضافة عرض جديد"} size="md">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input id="s-name" label="اسم العرض" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required />
          <div className="flex flex-col gap-1.5">
            <label htmlFor="s-desc" className="text-label-md font-medium text-on-surface-variant">
              الوصف
            </label>
            <textarea
              id="s-desc"
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              rows={3}
              required
              className="w-full rounded-md border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-body-md focus:border-secondary focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Select
              label="الفئة"
              options={Object.entries(groupLabels).map(([value, label]) => ({ value, label }))}
              value={form.group}
              onChange={(e) => setForm((f) => ({ ...f, group: e.target.value as SymptomGroup }))}
            />
            <Select
              label="الشدة"
              options={[
                { value: "low", label: "خفيف" },
                { value: "moderate", label: "متوسط" },
                { value: "high", label: "شائع جداً" },
              ]}
              value={form.severity}
              onChange={(e) => setForm((f) => ({ ...f, severity: e.target.value as "low" | "moderate" | "high" }))}
            />
          </div>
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
