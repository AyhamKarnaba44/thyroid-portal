import type { FAQItem, ID } from "@/types";
import { mockFAQs } from "@/services/mock/faq.mock";
import { delay, generateId, ServiceError } from "@/lib/asyncUtils";

let db: FAQItem[] = [...mockFAQs];

export const faqService = {
  async list(): Promise<FAQItem[]> {
    await delay(150);
    return [...db].sort((a, b) => a.order - b.order);
  },

  async create(input: Omit<FAQItem, "id">): Promise<FAQItem> {
    await delay();
    const item: FAQItem = { ...input, id: generateId("faq") };
    db = [...db, item];
    return item;
  },

  async update(id: ID, patch: Partial<Omit<FAQItem, "id">>): Promise<FAQItem> {
    await delay();
    const idx = db.findIndex((f) => f.id === id);
    if (idx === -1) throw new ServiceError("السؤال غير موجود", 404);
    const updated = { ...db[idx], ...patch };
    db = [...db.slice(0, idx), updated, ...db.slice(idx + 1)];
    return updated;
  },

  async remove(id: ID): Promise<void> {
    await delay();
    db = db.filter((f) => f.id !== id);
  },
};
