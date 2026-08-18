import type { Category } from "@/types";

export const mockCategories: Category[] = [
  { id: "cat-1", name: "الغدة الدرقية", slug: "thyroid", description: "مقالات عامة حول الغدة الدرقية" },
  { id: "cat-2", name: "الأعراض", slug: "symptoms", description: "أعراض اضطرابات الغدة الدرقية" },
  { id: "cat-3", name: "التشخيص", slug: "diagnosis", description: "الفحوصات وطرق التشخيص" },
  { id: "cat-4", name: "العلاج", slug: "treatment", description: "خيارات العلاج والأدوية" },
  { id: "cat-5", name: "التغذية", slug: "nutrition", description: "التغذية وتأثيرها على صحة الغدة" },
  { id: "cat-6", name: "التوعية الصحية", slug: "awareness", description: "نصائح لنمط حياة صحي وتوعية عامة" },
];
