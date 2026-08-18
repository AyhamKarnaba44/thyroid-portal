import type { Symptom, SymptomListQuery, PaginatedResult, ID } from "@/types";
import { mockSymptoms } from "@/services/mock/symptoms.mock";
import { delay, generateId, slugify, ServiceError } from "@/lib/asyncUtils";

let db: Symptom[] = [...mockSymptoms];

export const symptomsService = {
  async list(query: SymptomListQuery = {}): Promise<PaginatedResult<Symptom>> {
    await delay();
    const { search = "", group = "all", page = 1, pageSize = 20 } = query;

    let items = [...db];
    if (group !== "all") items = items.filter((s) => s.group === group);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      items = items.filter((s) => s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q));
    }

    const total = items.length;
    const start = (page - 1) * pageSize;
    const paged = items.slice(start, start + pageSize);

    return { items: paged, total, page, pageSize };
  },

  async listAll(): Promise<Symptom[]> {
    await delay(150);
    return [...db];
  },

  async getById(id: ID): Promise<Symptom | null> {
    await delay();
    return db.find((s) => s.id === id) ?? null;
  },

  async getBySlug(slug: string): Promise<Symptom | null> {
    await delay();
    return db.find((s) => s.slug === slug) ?? null;
  },

  async create(input: Omit<Symptom, "id" | "createdAt" | "updatedAt" | "slug"> & { slug?: string }): Promise<Symptom> {
    await delay();
    const now = new Date().toISOString();
    const symptom: Symptom = {
      ...input,
      id: generateId("sym"),
      slug: input.slug || slugify(input.name),
      createdAt: now,
      updatedAt: now,
    };
    db = [symptom, ...db];
    return symptom;
  },

  async update(id: ID, patch: Partial<Omit<Symptom, "id" | "createdAt">>): Promise<Symptom> {
    await delay();
    const idx = db.findIndex((s) => s.id === id);
    if (idx === -1) throw new ServiceError("العرض غير موجود", 404);
    const updated: Symptom = { ...db[idx], ...patch, updatedAt: new Date().toISOString() };
    db = [...db.slice(0, idx), updated, ...db.slice(idx + 1)];
    return updated;
  },

  async remove(id: ID): Promise<void> {
    await delay();
    const exists = db.some((s) => s.id === id);
    if (!exists) throw new ServiceError("العرض غير موجود", 404);
    db = db.filter((s) => s.id !== id);
  },
};
