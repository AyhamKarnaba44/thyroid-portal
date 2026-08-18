import type { Category, ID } from "@/types";
import { mockCategories } from "@/services/mock/categories.mock";
import { delay, generateId, slugify, ServiceError } from "@/lib/asyncUtils";

let db: Category[] = [...mockCategories];

export const categoriesService = {
  async list(): Promise<Category[]> {
    await delay(150);
    return [...db];
  },

  async getById(id: ID): Promise<Category | null> {
    await delay();
    return db.find((c) => c.id === id) ?? null;
  },

  async create(input: Omit<Category, "id" | "slug"> & { slug?: string }): Promise<Category> {
    await delay();
    const category: Category = {
      ...input,
      id: generateId("cat"),
      slug: input.slug || slugify(input.name),
    };
    db = [...db, category];
    return category;
  },

  async update(id: ID, patch: Partial<Omit<Category, "id">>): Promise<Category> {
    await delay();
    const idx = db.findIndex((c) => c.id === id);
    if (idx === -1) throw new ServiceError("التصنيف غير موجود", 404);
    const updated = { ...db[idx], ...patch };
    db = [...db.slice(0, idx), updated, ...db.slice(idx + 1)];
    return updated;
  },

  async remove(id: ID): Promise<void> {
    await delay();
    db = db.filter((c) => c.id !== id);
  },
};
