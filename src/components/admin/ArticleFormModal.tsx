import { useState, useEffect, type FormEvent } from "react";
import type { Article, Category, Author, ArticleStatus } from "@/types";
import { articlesService } from "@/services/articlesService";
import { useToast } from "@/context/ToastContext";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  article: Article | null;
  categories: Category[];
  authors: Author[];
  onSaved: () => void;
}

const emptyForm = {
  title: "",
  excerpt: "",
  content: "",
  categoryId: "",
  authorId: "",
  status: "draft" as ArticleStatus,
};

export function ArticleFormModal({ isOpen, onClose, article, categories, authors, onSaved }: Props) {
  const { showToast } = useToast();
  const [form, setForm] = useState(emptyForm);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (article) {
      setForm({
        title: article.title,
        excerpt: article.excerpt,
        content: article.content,
        categoryId: article.categoryId,
        authorId: article.authorId,
        status: article.status,
      });
    } else {
      setForm({ ...emptyForm, categoryId: categories[0]?.id ?? "", authorId: authors[0]?.id ?? "" });
    }
  }, [article, categories, authors, isOpen]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      if (article) {
        await articlesService.update(article.id, form);
        showToast("تم تحديث المقال بنجاح (محاكاة — لم يُحفظ في قاعدة بيانات حقيقية)");
      } else {
        await articlesService.create({
          ...form,
          publishedAt: form.status === "published" ? new Date().toISOString() : undefined,
        });
        showToast("تمت إضافة المقال بنجاح (محاكاة — لم يُحفظ في قاعدة بيانات حقيقية)");
      }
      onSaved();
    } catch {
      showToast("تعذّر حفظ المقال", "error");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={article ? "تعديل المقال" : "إضافة مقال جديد"} size="lg">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          id="title"
          label="عنوان المقال"
          value={form.title}
          onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
          required
        />

        <div className="flex flex-col gap-1.5">
          <label htmlFor="excerpt" className="text-label-md font-medium text-on-surface-variant">
            مقتطف مختصر
          </label>
          <textarea
            id="excerpt"
            value={form.excerpt}
            onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))}
            rows={2}
            required
            className="w-full rounded-md border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-body-md focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="content" className="text-label-md font-medium text-on-surface-variant">
            محتوى المقال
          </label>
          <textarea
            id="content"
            value={form.content}
            onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
            rows={5}
            required
            className="w-full rounded-md border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-body-md focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Select
            label="التصنيف"
            options={categories.map((c) => ({ value: c.id, label: c.name }))}
            value={form.categoryId}
            onChange={(e) => setForm((f) => ({ ...f, categoryId: e.target.value }))}
          />
          <Select
            label="الكاتب"
            options={authors.map((a) => ({ value: a.id, label: a.name }))}
            value={form.authorId}
            onChange={(e) => setForm((f) => ({ ...f, authorId: e.target.value }))}
          />
          <Select
            label="الحالة"
            options={[
              { value: "draft", label: "مسودة" },
              { value: "review", label: "قيد المراجعة" },
              { value: "published", label: "منشور" },
            ]}
            value={form.status}
            onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as ArticleStatus }))}
          />
        </div>

        <div className="mt-2 flex justify-end gap-3">
          <Button type="button" variant="outline" onClick={onClose}>
            إلغاء
          </Button>
          <Button type="submit" isLoading={isSaving}>
            {article ? "حفظ التعديلات" : "إضافة المقال"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
