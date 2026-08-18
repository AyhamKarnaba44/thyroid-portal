// ============================================================
// Domain types — shared contract between UI and services layer.
// Any future real backend (Supabase / ASP.NET Core API) should
// be able to satisfy these same shapes without touching the UI.
// ============================================================

export type ID = string;

export type ArticleStatus = "published" | "draft" | "review";

export interface Category {
  id: ID;
  name: string;
  slug: string;
  description?: string;
}

export interface Author {
  id: ID;
  name: string;
  title?: string; // e.g. "استشاري الغدد الصماء"
  avatarUrl?: string;
  bio?: string;
}

export interface Article {
  id: ID;
  title: string;
  slug: string;
  excerpt: string;
  content: string; // markdown or plain text body
  coverImageUrl?: string;
  categoryId: ID;
  authorId: ID;
  status: ArticleStatus;
  views: number;
  featured?: boolean;
  readTimeMinutes?: number;
  publishedAt?: string; // ISO date string, undefined if not published
  createdAt: string;
  updatedAt: string;
}

export type DiseaseCategory =
  | "hypothyroidism" // قصور الغدة
  | "hyperthyroidism" // فرط نشاط الغدة
  | "autoimmune" // أمراض المناعة الذاتية
  | "nodules" // العقيدات والأورام
  | "other"; // أمراض أخرى

export interface Disease {
  id: ID;
  name: string;
  nameEn?: string;
  slug: string;
  summary: string;
  description: string;
  category: DiseaseCategory;
  iconName: string; // lucide-react icon name
  imageUrl?: string;
  relatedSymptomIds: ID[];
  createdAt: string;
  updatedAt: string;
}

export type SymptomGroup = "energy" | "weight" | "mood" | "physical" | "other";

export interface Symptom {
  id: ID;
  name: string;
  slug: string;
  description: string;
  group: SymptomGroup;
  severity?: "low" | "moderate" | "high";
  relatedDiseaseIds: ID[];
  createdAt: string;
  updatedAt: string;
}

export interface FAQItem {
  id: ID;
  question: string;
  answer: string;
  categoryId?: ID;
  order: number;
}

export type UserRole = "admin" | "editor" | "author";

export interface AdminUser {
  id: ID;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
}

// ---- Auth ----
export interface AuthSession {
  user: AdminUser;
  token: string; // mock token only, no real JWT validation happens client-side
}

export interface LoginCredentials {
  email: string;
  password: string;
}

// ---- Generic list/query helpers used across services ----
export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface ListQuery {
  search?: string;
  page?: number;
  pageSize?: number;
}

export interface ArticleListQuery extends ListQuery {
  status?: ArticleStatus | "all";
  categoryId?: ID | "all";
  authorId?: ID | "all";
}

export interface DiseaseListQuery extends ListQuery {
  category?: DiseaseCategory | "all";
}

export interface SymptomListQuery extends ListQuery {
  group?: SymptomGroup | "all";
}
