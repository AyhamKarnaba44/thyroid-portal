import { useParams, Link } from "react-router-dom";
import { ArrowRight, Calendar, Eye, Clock } from "lucide-react";
import { useAsync } from "@/hooks/useAsync";
import { articlesService } from "@/services/articlesService";
import { authorsService } from "@/services/authorsService";
import { categoriesService } from "@/services/categoriesService";
import { formatArabicDate } from "@/lib/formatDate";
import { LoadingSkeleton, ErrorState, EmptyState } from "@/components/ui/States";
import { ArticleCoverArt } from "@/components/common/ArticleCoverArt";
import { CoverImage } from "@/components/common/CoverImage";
import { articleImages } from "@/assets/images/articles";
import { AvatarInitial } from "@/components/common/AvatarInitial";
import { MedicalDisclaimer } from "@/components/common/MedicalDisclaimer";

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: article, isLoading, error, reload } = useAsync(() => articlesService.getBySlug(slug!), [slug]);
  const { data: author } = useAsync(async () => (article ? authorsService.getById(article.authorId) : null), [article?.id]);
  const { data: category } = useAsync(async () => (article ? categoriesService.getById(article.categoryId) : null), [article?.id]);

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
          <div className="mb-3 flex items-center gap-3 text-label-sm text-on-surface-variant">
            {category && <span className="font-medium text-primary">{category.name}</span>}
            {article.readTimeMinutes && (
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {article.readTimeMinutes} دقائق قراءة
              </span>
            )}
          </div>

          <h1 className="text-headline-xl font-bold leading-snug text-on-surface">{article.title}</h1>

          <div className="mt-4 flex items-center gap-4 text-label-md text-on-surface-variant">
            {author && (
              <span className="flex items-center gap-2">
                <AvatarInitial name={author.name} />
                {author.name}
              </span>
            )}
            {article.publishedAt && (
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {formatArabicDate(article.publishedAt)}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Eye className="h-3.5 w-3.5" />
              {article.views} مشاهدة
            </span>
          </div>

          <div className="mt-6 h-56 overflow-hidden rounded-xl sm:h-72">
            <CoverImage
              src={articleImages[article.slug]}
              alt={article.title}
              fallback={<ArticleCoverArt seed={article.id.length} />}
            />
          </div>

          <div className="mt-8 space-y-5">
            {article.content.split("\n\n").map((paragraph, i) => (
              <p key={i} className="text-body-lg leading-relaxed text-on-surface-variant">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-10">
            <MedicalDisclaimer message="هذا المقال لأغراض تعليمية وتوعوية فقط ولا يغني عن استشارة الطبيب المختص لتشخيص حالتك أو وضع خطة علاجية." />
          </div>
        </article>
      )}
    </div>
  );
}
