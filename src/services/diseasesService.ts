import type { Disease, DiseaseListQuery, PaginatedResult, ID } from "@/types";
import { mockDiseases } from "@/services/mock/diseases.mock";
import { delay, generateId, slugify, ServiceError } from "@/lib/asyncUtils";

let db: Disease[] = [...mockDiseases];

export const diseasesService = {
  async list(query: DiseaseListQuery = {}): Promise<PaginatedResult<Disease>> {
    await delay();
    const { search = "", category = "all", page = 1, pageSize = 12 } = query;

    let items = [...db];
    if (category !== "all") items = items.filter((d) => d.category === category);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      items = items.filter((d) => d.name.toLowerCase().includes(q) || d.summary.toLowerCase().includes(q));
    }

    const total = items.length;
    const start = (page - 1) * pageSize;
    const paged = items.slice(start, start + pageSize);

    return { items: paged, total, page, pageSize };
  },

  async listAll(): Promise<Disease[]> {
    await delay(150);
    return [...db];
  },

  async getById(id: ID): Promise<Disease | null> {
    await delay();
    return db.find((d) => d.id === id) ?? null;
  },

  async getBySlug(slug: string): Promise<Disease | null> {
    await delay();
    return db.find((d) => d.slug === slug) ?? null;
  },

  async create(input: Omit<Disease, "id" | "createdAt" | "updatedAt" | "slug"> & { slug?: string }): Promise<Disease> {
    await delay();
    const now = new Date().toISOString();
    const disease: Disease = {
      ...input,
      id: generateId("dis"),
      slug: input.slug || slugify(input.name),
      createdAt: now,
      updatedAt: now,
    };
    db = [disease, ...db];
    return disease;
  },

  async update(id: ID, patch: Partial<Omit<Disease, "id" | "createdAt">>): Promise<Disease> {
    await delay();
    const idx = db.findIndex((d) => d.id === id);
    if (idx === -1) throw new ServiceError("المرض غير موجود", 404);
    const updated: Disease = { ...db[idx], ...patch, updatedAt: new Date().toISOString() };
    db = [...db.slice(0, idx), updated, ...db.slice(idx + 1)];
    return updated;
  },

  async remove(id: ID): Promise<void> {
    await delay();
    const exists = db.some((d) => d.id === id);
    if (!exists) throw new ServiceError("المرض غير موجود", 404);
    db = db.filter((d) => d.id !== id);
  },
};
