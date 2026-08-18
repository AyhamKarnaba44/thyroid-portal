import type { Author, ID } from "@/types";
import { mockAuthors } from "@/services/mock/authors.mock";
import { delay, generateId, ServiceError } from "@/lib/asyncUtils";

let db: Author[] = [...mockAuthors];

export const authorsService = {
  async list(): Promise<Author[]> {
    await delay(150);
    return [...db];
  },

  async getById(id: ID): Promise<Author | null> {
    await delay();
    return db.find((a) => a.id === id) ?? null;
  },

  async create(input: Omit<Author, "id">): Promise<Author> {
    await delay();
    const author: Author = { ...input, id: generateId("auth") };
    db = [...db, author];
    return author;
  },

  async update(id: ID, patch: Partial<Omit<Author, "id">>): Promise<Author> {
    await delay();
    const idx = db.findIndex((a) => a.id === id);
    if (idx === -1) throw new ServiceError("الكاتب غير موجود", 404);
    const updated = { ...db[idx], ...patch };
    db = [...db.slice(0, idx), updated, ...db.slice(idx + 1)];
    return updated;
  },

  async remove(id: ID): Promise<void> {
    await delay();
    db = db.filter((a) => a.id !== id);
  },
};
