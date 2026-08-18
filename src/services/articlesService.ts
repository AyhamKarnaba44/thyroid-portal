import type { Article, ArticleListQuery, PaginatedResult, ID } from "@/types";
import { mockArticles } from "@/services/mock/articles.mock";
import { delay, generateId, slugify, ServiceError } from "@/lib/asyncUtils";

// In-memory store — resets on page reload. This is intentionally the ONLY
// place that touches the mock array, so swapping to a real API later means
// rewriting just this file's function bodies; every caller keeps working.
let db: Article[] = [...mockArticles];

export const articlesService = {
  async list(query: ArticleListQuery = {}): Promise<PaginatedResult<Article>> {
    await delay();
    const { search = "", status = "all", categoryId = "all", authorId = "all", page = 1, pageSize = 10 } = query;

    let items = [...db];

    if (status !== "all") items = items.filter((a) => a.status === status);
    if (categoryId !== "all") items = items.filter((a) => a.categoryId === categoryId);
    if (authorId !== "all") items = items.filter((a) => a.authorId === authorId);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      items = items.filter((a) => a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q));
    }

    items.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

    const total = items.length;
    const start = (page - 1) * pageSize;
    const paged = items.slice(start, start + pageSize);

    return { items: paged, total, page, pageSize };
  },

  async getFeatured(): Promise<Article | null> {
    await delay(150);
    return db.find((a) => a.featured && a.status === "published") ?? null;
  },

  async getById(id: ID): Promise<Article | null> {
    await delay();
    return db.find((a) => a.id === id) ?? null;
  },

  async getBySlug(slug: string): Promise<Article | null> {
    await delay();
    return db.find((a) => a.slug === slug) ?? null;
  },

  async create(input: Omit<Article, "id" | "createdAt" | "updatedAt" | "views" | "slug"> & { slug?: string }): Promise<Article> {
    await delay();
    const now = new Date().toISOString();
    const article: Article = {
      ...input,
      id: generateId("art"),
      slug: input.slug || slugify(input.title),
      views: 0,
      createdAt: now,
      updatedAt: now,
    };
    db = [article, ...db];
    return article;
  },

  async update(id: ID, patch: Partial<Omit<Article, "id" | "createdAt">>): Promise<Article> {
    await delay();
    const idx = db.findIndex((a) => a.id === id);
    if (idx === -1) throw new ServiceError("المقال غير موجود", 404);
    const updated: Article = { ...db[idx], ...patch, updatedAt: new Date().toISOString() };
    db = [...db.slice(0, idx), updated, ...db.slice(idx + 1)];
    return updated;
  },

  async remove(id: ID): Promise<void> {
    await delay();
    const exists = db.some((a) => a.id === id);
    if (!exists) throw new ServiceError("المقال غير موجود", 404);
    db = db.filter((a) => a.id !== id);
  },

  async removeMany(ids: ID[]): Promise<void> {
    await delay();
    const idSet = new Set(ids);
    db = db.filter((a) => !idSet.has(a.id));
  },
};
