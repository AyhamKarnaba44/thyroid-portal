import { Link } from "react-router-dom";
import { Clock, ArrowLeft } from "lucide-react";
import type { Article, Author, Category } from "@/types";
import { ArticleCoverArt } from "@/components/common/ArticleCoverArt";
import { CoverImage } from "@/components/common/CoverImage";
import { articleImages } from "@/assets/images/articles";
import { AvatarInitial } from "@/components/common/AvatarInitial";
import { formatArabicDate } from "@/lib/formatDate";
import { Card } from "@/components/ui/Card";

export function FeaturedArticleCard({
  article,
  author,
  category,
}: {
  article: Article;
  author?: Author | null;
  category?: Category | null;
}) {
  return (
    <Card padded={false} className="mb-8 overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="relative order-1 h-56 md:order-2 md:h-full">
          <CoverImage src={articleImages[article.slug]} alt={article.title} fallback={<ArticleCoverArt seed={0} />} />
          <span className="absolute end-4 top-4 rounded-full bg-secondary px-3 py-1 text-label-sm font-semibold text-on-secondary">
            مقالة مميزة
          </span>
        </div>
        <div className="order-2 flex flex-col justify-center p-6 md:order-1 md:p-8">
          <div className="mb-3 flex items-center gap-3 text-label-sm text-on-surface-variant">
            {category && <span className="font-medium text-primary">{category.name}</span>}
            {article.readTimeMinutes && (
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {article.readTimeMinutes} دقائق قراءة
              </span>
            )}
          </div>
          <h2 className="text-headline-lg font-bold leading-snug text-on-surface">{article.title}</h2>
          <p className="mt-3 text-body-md text-on-surface-variant">{article.excerpt}</p>
          <div className="mt-5 flex items-center justify-between">
            <div className="flex items-center gap-2 text-label-md text-on-surface">
              {author && <AvatarInitial name={author.name} size="md" />}
              <div>
                <p className="font-medium">{author?.name}</p>
                {article.publishedAt && (
                  <p className="text-label-sm text-on-surface-variant">{formatArabicDate(article.publishedAt)}</p>
                )}
              </div>
            </div>
            <Link
              to={`/articles/${article.slug}`}
              aria-label="اقرأ المقال"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-on-primary hover:bg-primary-container"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
}
