import { useParams, Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useAsync } from "@/hooks/useAsync";
import { diseasesService } from "@/services/diseasesService";
import { symptomsService } from "@/services/symptomsService";
import { resolveIcon } from "@/lib/iconMap";
import { LoadingSkeleton, ErrorState, EmptyState } from "@/components/ui/States";
import { MedicalDisclaimer } from "@/components/common/MedicalDisclaimer";
import { diseaseImages } from "@/assets/images/diseases";

export function DiseaseDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: disease, isLoading, error, reload } = useAsync(() => diseasesService.getBySlug(slug!), [slug]);
  const { data: allSymptoms } = useAsync(() => symptomsService.listAll(), []);

  return (
    <div className="mx-auto max-w-[900px] px-4 py-10 md:px-8">
      <Link to="/diseases" className="mb-6 inline-flex items-center gap-1.5 text-label-md font-medium text-primary hover:underline">
        <ArrowRight className="h-4 w-4" />
        العودة إلى قائمة الأمراض
      </Link>

      {isLoading && <LoadingSkeleton rows={3} />}
      {error && <ErrorState onRetry={reload} />}
      {!isLoading && !error && !disease && <EmptyState title="المرض غير موجود" description="لم نتمكن من العثور على هذا المرض." />}

      {disease && (
        <>
          <div className="mb-6 flex items-center gap-4">
            {(() => {
              const Icon = resolveIcon(disease.iconName);
              return (
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
                  <Icon className="h-6 w-6" />
                </span>
              );
            })()}
            <h1 className="text-headline-xl font-bold text-on-surface">{disease.name}</h1>
          </div>

          {diseaseImages[disease.slug] && (
            <div className="mb-6 h-56 overflow-hidden rounded-xl sm:h-72">
              <img src={diseaseImages[disease.slug]} alt={disease.name} className="h-full w-full object-cover" />
            </div>
          )}

          <p className="text-body-lg leading-relaxed text-on-surface-variant">{disease.description}</p>

          <div className="my-8">
            <MedicalDisclaimer />
          </div>

          {allSymptoms && disease.relatedSymptomIds.length > 0 && (
            <section>
              <h2 className="mb-4 text-headline-md font-bold text-on-surface">الأعراض المرتبطة</h2>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {allSymptoms
                  .filter((s) => disease.relatedSymptomIds.includes(s.id))
                  .map((s) => (
                    <li key={s.id}>
                      <Link
                        to={`/symptoms/${s.slug}`}
                        className="block rounded-md border border-outline-variant/60 bg-surface-container-lowest px-4 py-3 text-body-md text-on-surface hover:border-secondary"
                      >
                        {s.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </section>
          )}
        </>
      )}
    </div>
  );
}
