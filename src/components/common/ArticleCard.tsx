import { Link } from "react-router-dom";
import { Bookmark, Calendar } from "lucide-react";
import type { Article, Author, Category } from "@/types";
import { ArticleCoverArt } from "@/components/common/ArticleCoverArt";
import { CoverImage } from "@/components/common/CoverImage";
import { articleImages } from "@/assets/images/articles";
import { AvatarInitial } from "@/components/common/AvatarInitial";
import { formatArabicDate } from "@/lib/formatDate";
import { Card } from "@/components/ui/Card";

export function ArticleCard({
  article,
  author,
  category,
  seed = 0,
}: {
  article: Article;
  author?: Author | null;
  category?: Category | null;
  seed?: number;
}) {
  return (
    <Link to={`/articles/${article.slug}`}>
      <Card padded={false} hover className="flex h-full flex-col overflow-hidden">
        <div className="relative h-36 w-full">
          <CoverImage src={articleImages[article.slug]} alt={article.title} fallback={<ArticleCoverArt seed={seed} />} />
          {category && (
            <span className="absolute start-3 top-3 rounded-full bg-surface-container-lowest/90 px-3 py-1 text-label-sm font-medium text-on-surface backdrop-blur">
              {category.name}
            </span>
          )}
          <span className="absolute end-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-surface-container-lowest/90 text-on-surface-variant backdrop-blur">
            <Bookmark className="h-3.5 w-3.5" />
          </span>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-body-lg font-semibold leading-snug text-on-surface">{article.title}</h3>
          <p className="mt-2 flex-1 text-body-md text-on-surface-variant line-clamp-2">{article.excerpt}</p>
          <div className="mt-4 flex items-center justify-between border-t border-outline-variant/50 pt-3 text-label-sm text-on-surface-variant">
            <span className="flex items-center gap-1.5">
              {author && <AvatarInitial name={author.name} />}
              {author?.name}
            </span>
            {article.publishedAt && (
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {formatArabicDate(article.publishedAt)}
              </span>
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
}
