import { useState, useEffect, type FormEvent } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useAsync } from "@/hooks/useAsync";
import { faqService } from "@/services/faqService";
import { useToast } from "@/context/ToastContext";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { LoadingSkeleton, EmptyState, ErrorState } from "@/components/ui/States";
import type { FAQItem } from "@/types";

const emptyForm = { question: "", answer: "" };

export function AdminFAQPage() {
  const { showToast } = useToast();
  const { data: faqs, isLoading, error, reload } = useAsync(() => faqService.list(), []);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<FAQItem | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [isSaving, setIsSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<FAQItem | null>(null);

  useEffect(() => {
    setForm(editing ? { question: editing.question, answer: editing.answer } : emptyForm);
  }, [editing, formOpen]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      if (editing) {
        await faqService.update(editing.id, form);
        showToast("تم تحديث السؤال بنجاح (محاكاة)");
      } else {
        await faqService.create({ ...form, order: (faqs?.length ?? 0) + 1 });
        showToast("تمت إضافة السؤال بنجاح (محاكاة)");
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
    await faqService.remove(deleteTarget.id);
    showToast("تم حذف السؤال (محاكاة)");
    setDeleteTarget(null);
    reload();
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-headline-lg font-bold text-on-surface">الأسئلة الشائعة</h1>
          <p className="mt-1 text-body-md text-on-surface-variant">إدارة الأسئلة والأجوبة المعروضة للزوار.</p>
        </div>
        <Button
          icon={<Plus className="h-4 w-4" />}
          onClick={() => {
            setEditing(null);
            setFormOpen(true);
          }}
        >
          إضافة سؤال
        </Button>
      </div>

      {isLoading && <LoadingSkeleton rows={3} />}
      {error && <ErrorState onRetry={reload} />}
      {faqs && faqs.length === 0 && <EmptyState />}

      {faqs && faqs.length > 0 && (
        <div className="flex flex-col gap-3">
          {faqs.map((f) => (
            <Card key={f.id} className="flex items-start justify-between gap-4">
              <div>
                <p className="text-body-lg font-semibold text-on-surface">{f.question}</p>
                <p className="mt-1 text-body-md text-on-surface-variant">{f.answer}</p>
              </div>
              <div className="flex shrink-0 gap-1">
                <button
                  aria-label="تعديل"
                  onClick={() => {
                    setEditing(f);
                    setFormOpen(true);
                  }}
                  className="flex h-8 w-8 items-center justify-center rounded-md text-on-surface-variant hover:bg-surface-container-low"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  aria-label="حذف"
                  onClick={() => setDeleteTarget(f)}
                  className="flex h-8 w-8 items-center justify-center rounded-md text-error hover:bg-error-container"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal isOpen={formOpen} onClose={() => setFormOpen(false)} title={editing ? "تعديل السؤال" : "إضافة سؤال"} size="md">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            id="f-q"
            label="السؤال"
            value={form.question}
            onChange={(e) => setForm((f) => ({ ...f, question: e.target.value }))}
            required
          />
          <div className="flex flex-col gap-1.5">
            <label htmlFor="f-a" className="text-label-md font-medium text-on-surface-variant">
              الإجابة
            </label>
            <textarea
              id="f-a"
              value={form.answer}
              onChange={(e) => setForm((f) => ({ ...f, answer: e.target.value }))}
              rows={4}
              required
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
        هل أنت متأكد من حذف هذا السؤال؟
      </Modal>
    </div>
  );
}
