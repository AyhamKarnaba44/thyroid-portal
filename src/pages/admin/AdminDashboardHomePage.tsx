import { FileText, Stethoscope, Activity, Eye } from "lucide-react";
import { useAsync } from "@/hooks/useAsync";
import { articlesService } from "@/services/articlesService";
import { diseasesService } from "@/services/diseasesService";
import { symptomsService } from "@/services/symptomsService";
import { useAuth } from "@/context/AuthContext";
import { Card } from "@/components/ui/Card";
import { ArticleStatusChip } from "@/components/ui/StatusChip";
import { LoadingSkeleton } from "@/components/ui/States";
import { formatNumber } from "@/lib/formatDate";
import { Link } from "react-router-dom";

export function AdminDashboardHomePage() {
  const { session } = useAuth();
  const { data: articlesRes, isLoading: loadingArticles } = useAsync(() => articlesService.list({ pageSize: 100 }), []);
  const { data: diseases, isLoading: loadingDiseases } = useAsync(() => diseasesService.listAll(), []);
  const { data: symptoms, isLoading: loadingSymptoms } = useAsync(() => symptomsService.listAll(), []);

  const totalViews = articlesRes?.items.reduce((sum, a) => sum + a.views, 0) ?? 0;
  const isLoading = loadingArticles || loadingDiseases || loadingSymptoms;

  const stats = [
    { label: "إجمالي المقالات", value: articlesRes?.total ?? 0, icon: FileText },
    { label: "الأمراض الموثّقة", value: diseases?.length ?? 0, icon: Stethoscope },
    { label: "الأعراض الموثّقة", value: symptoms?.length ?? 0, icon: Activity },
    { label: "إجمالي المشاهدات", value: totalViews, icon: Eye },
  ];

  return (
    <div>
      <h1 className="text-headline-lg font-bold text-on-surface">
        أهلاً {session?.user.name.replace("د. ", "") ?? ""} 👋
      </h1>
      <p className="mt-1 text-body-md text-on-surface-variant">نظرة عامة على محتوى المنصة.</p>

      {isLoading ? (
        <div className="mt-6">
          <LoadingSkeleton rows={2} />
        </div>
      ) : (
        <>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <Card key={s.label} className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-fixed text-on-primary-fixed">
                  <s.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-label-sm text-on-surface-variant">{s.label}</p>
                  <p className="text-headline-lg font-bold text-on-surface">{formatNumber(s.value)}</p>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-8">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-headline-md font-semibold text-on-surface">أحدث المقالات</h2>
              <Link to="/admin/articles" className="text-label-md font-medium text-primary hover:underline">
                عرض الكل
              </Link>
            </div>
            <Card padded={false}>
              <table className="w-full text-start">
                <tbody>
                  {articlesRes?.items.slice(0, 5).map((a) => (
                    <tr key={a.id} className="border-b border-outline-variant/40 last:border-0">
                      <td className="px-5 py-3 text-body-md text-on-surface">{a.title}</td>
                      <td className="px-5 py-3">
                        <ArticleStatusChip status={a.status} />
                      </td>
                      <td className="px-5 py-3 text-end text-label-sm text-on-surface-variant">{formatNumber(a.views)} مشاهدة</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
