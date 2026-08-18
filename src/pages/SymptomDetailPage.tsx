import { useParams, Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useAsync } from "@/hooks/useAsync";
import { symptomsService } from "@/services/symptomsService";
import { diseasesService } from "@/services/diseasesService";
import { LoadingSkeleton, ErrorState, EmptyState } from "@/components/ui/States";
import { MedicalDisclaimer } from "@/components/common/MedicalDisclaimer";
import { symptomImages } from "@/assets/images/symptoms";

export function SymptomDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: symptom, isLoading, error, reload } = useAsync(() => symptomsService.getBySlug(slug!), [slug]);
  const { data: allDiseases } = useAsync(() => diseasesService.listAll(), []);

  return (
    <div className="mx-auto max-w-[900px] px-4 py-10 md:px-8">
      <Link to="/symptoms" className="mb-6 inline-flex items-center gap-1.5 text-label-md font-medium text-primary hover:underline">
        <ArrowRight className="h-4 w-4" />
        العودة إلى قائمة الأعراض
      </Link>

      {isLoading && <LoadingSkeleton rows={3} />}
      {error && <ErrorState onRetry={reload} />}
      {!isLoading && !error && !symptom && <EmptyState title="العرض غير موجود" description="لم نتمكن من العثور على هذا العرض." />}

      {symptom && (
        <>
          <h1 className="text-headline-xl font-bold text-on-surface">{symptom.name}</h1>

          {symptomImages[symptom.slug] && (
            <div className="my-6 h-56 overflow-hidden rounded-xl sm:h-72">
              <img src={symptomImages[symptom.slug]} alt={symptom.name} className="h-full w-full object-cover" />
            </div>
          )}

          <p className="mt-4 text-body-lg leading-relaxed text-on-surface-variant">{symptom.description}</p>

          <div className="my-8">
            <MedicalDisclaimer message="وجود هذا العرض لا يعني بالضرورة وجود مرض في الغدة الدرقية. استشر طبيبك لتقييم حالتك." />
          </div>

          {allDiseases && symptom.relatedDiseaseIds.length > 0 && (
            <section>
              <h2 className="mb-4 text-headline-md font-bold text-on-surface">قد يرتبط هذا العرض بـ</h2>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {allDiseases
                  .filter((d) => symptom.relatedDiseaseIds.includes(d.id))
                  .map((d) => (
                    <li key={d.id}>
                      <Link
                        to={`/diseases/${d.slug}`}
                        className="block rounded-md border border-outline-variant/60 bg-surface-container-lowest px-4 py-3 text-body-md text-on-surface hover:border-secondary"
                      >
                        {d.name}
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
