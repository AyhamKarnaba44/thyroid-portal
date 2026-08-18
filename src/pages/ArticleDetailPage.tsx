import { useParams, Link } from "react-router-dom";
import { ArrowRight, Calendar, Eye } from "lucide-react";
import { useAsync } from "@/hooks/useAsync";
import { articlesService } from "@/services/articlesService";
import { authorsService } from "@/services/authorsService";
import { formatArabicDate } from "@/lib/formatDate";
import { LoadingSkeleton, ErrorState, EmptyState } from "@/components/ui/States";

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: article, isLoading, error, reload } = useAsync(() => articlesService.getBySlug(slug!), [slug]);
  const { data: author } = useAsync(async () => (article ? authorsService.getById(article.authorId) : null), [article?.id]);

  return (
    <div className="mx-auto max-w-[800px] px-4 py-10 md:px-8">
      <Link to="/articles" className="mb-6 inline-flex items-center gap-1.5 text-label-md font-medium text-primary hover:underline">
        <ArrowRight className="h-4 w-4" />
        العودة إلى المقالات
      </Link>

      {isLoading && <LoadingSkeleton rows={4} />}
      {error && <ErrorState onRetry={reload} />}
      {!isLoading && !error && !article && <EmptyState title="المقال غير موجود" description="لم نتمكن من العثور على هذا المقال." />}

      {article && (
        <article>
          <h1 className="text-headline-xl font-bold text-on-surface">{article.title}</h1>
          <div className="mt-4 flex items-center gap-4 text-label-md text-on-surface-variant">
            {author && <span>{author.name}</span>}
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {article.publishedAt && formatArabicDate(article.publishedAt)}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="h-3.5 w-3.5" />
              {article.views} مشاهدة
            </span>
          </div>
          <p className="mt-8 text-body-lg leading-relaxed text-on-surface-variant">{article.content}</p>
        </article>
      )}
    </div>
  );
}
