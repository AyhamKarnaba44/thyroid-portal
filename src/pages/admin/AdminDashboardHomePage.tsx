import { Link } from "react-router-dom";
import { Eye, Users, Tags, Stethoscope, FileText, TrendingUp, TrendingDown, Plus } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { useAsync } from "@/hooks/useAsync";
import { articlesService } from "@/services/articlesService";
import { diseasesService } from "@/services/diseasesService";
import { categoriesService } from "@/services/categoriesService";
import { useAuth } from "@/context/AuthContext";
import { Card } from "@/components/ui/Card";
import { ArticleStatusChip, StatusChip } from "@/components/ui/StatusChip";
import { LoadingSkeleton } from "@/components/ui/States";
import { AvatarInitial } from "@/components/common/AvatarInitial";
import { formatNumber } from "@/lib/formatDate";
import { mockActivityLog, mockEngagementTrend, type ActivityAction } from "@/services/mock/activity.mock";

const actionLabels: Record<ActivityAction, { label: string; tone: "primary" | "success" | "error" | "warning" }> = {
  edit: { label: "تعديل", tone: "primary" },
  add: { label: "إضافة", tone: "success" },
  delete: { label: "حذف", tone: "error" },
  review: { label: "مراجعة", tone: "warning" },
};

export function AdminDashboardHomePage() {
  const { session } = useAuth();
  const { data: articlesRes, isLoading: loadingArticles } = useAsync(() => articlesService.list({ pageSize: 100 }), []);
  const { data: diseases, isLoading: loadingDiseases } = useAsync(() => diseasesService.listAll(), []);
  const { data: categories, isLoading: loadingCategories } = useAsync(() => categoriesService.list(), []);

  const totalViews = articlesRes?.items.reduce((sum, a) => sum + a.views, 0) ?? 0;
  const isLoading = loadingArticles || loadingDiseases || loadingCategories;

  const stats = [
    { label: "مشاهدات المنصة", value: totalViews, trend: "-2%", trendUp: false, icon: Eye },
    { label: "المستخدمون النشطون", value: 8942, trend: "+18%", trendUp: true, icon: Users },
    { label: "التصنيفات الطبية", value: categories?.length ?? 0, trend: "مستقر", trendUp: null, icon: Tags },
    { label: "قاعدة الأمراض", value: diseases?.length ?? 0, trend: "+2 حديثاً", trendUp: true, icon: Stethoscope },
    { label: "إجمالي المقالات", value: articlesRes?.total ?? 0, trend: "+12%", trendUp: true, icon: FileText },
  ];

  const articlesByCategory =
    categories?.map((cat) => ({
      name: cat.name,
      count: articlesRes?.items.filter((a) => a.categoryId === cat.id).length ?? 0,
    })) ?? [];

  return (
    <div>
      <h1 className="text-headline-lg font-bold text-on-surface">مرحباً {session?.user.name.replace("د. ", "") ?? ""}،</h1>
      <p className="mt-1 text-body-md text-on-surface-variant">إليك نظرة عامة على أداء المنصة اليوم.</p>

      {isLoading ? (
        <div className="mt-6">
          <LoadingSkeleton rows={2} />
        </div>
      ) : (
        <>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {stats.map((s) => (
              <Card key={s.label} className="relative overflow-hidden">
                <span
                  className={`absolute inset-y-0 start-0 w-1 ${
                    s.trendUp === null ? "bg-outline-variant" : s.trendUp ? "bg-success" : "bg-error"
                  }`}
                />
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
                    <s.icon className="h-4.5 w-4.5" />
                  </span>
                </div>
                <p className="mt-3 text-label-sm text-on-surface-variant">{s.label}</p>
                <p className="text-headline-lg font-bold text-on-surface">{formatNumber(s.value)}</p>
                <p
                  className={`mt-1 flex items-center gap-1 text-label-sm ${
                    s.trendUp === null ? "text-on-surface-variant" : s.trendUp ? "text-success" : "text-error"
                  }`}
                >
                  {s.trendUp === true && <TrendingUp className="h-3.5 w-3.5" />}
                  {s.trendUp === false && <TrendingDown className="h-3.5 w-3.5" />}
                  {s.trend}
                </p>
              </Card>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Card>
              <h2 className="mb-4 text-body-lg font-semibold text-on-surface">نشر المقالات بالتصنيف</h2>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={articlesByCategory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-outline-variant)" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: "var(--color-on-surface-variant)" }} />
                  <YAxis tick={{ fontSize: 11, fill: "var(--color-on-surface-variant)" }} allowDecimals={false} />
                  <Tooltip
                    contentStyle={{ direction: "rtl", fontFamily: "var(--font-arabic)", fontSize: 13, borderRadius: 8 }}
                  />
                  <Bar dataKey="count" name="عدد المقالات" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            <Card>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-body-lg font-semibold text-on-surface">تفاعل القراء مع المقالات</h2>
                <span className="text-label-sm text-on-surface-variant">آخر 7 أيام</span>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={mockEngagementTrend}>
                  <defs>
                    <linearGradient id="engagementFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.25} />
                      <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-outline-variant)" vertical={false} />
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: "var(--color-on-surface-variant)" }} />
                  <YAxis tick={{ fontSize: 11, fill: "var(--color-on-surface-variant)" }} allowDecimals={false} />
                  <Tooltip
                    contentStyle={{ direction: "rtl", fontFamily: "var(--font-arabic)", fontSize: 13, borderRadius: 8 }}
                  />
                  <Area type="monotone" dataKey="value" name="تفاعل" stroke="var(--color-primary)" fill="url(#engagementFill)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </Card>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Card padded={false}>
              <div className="flex items-center justify-between p-5 pb-0">
                <h2 className="text-body-lg font-semibold text-on-surface">أحدث المقالات المضافة</h2>
                <Link
                  to="/admin/articles"
                  className="flex items-center gap-1 rounded-md bg-primary px-3 py-1.5 text-label-sm font-medium text-on-primary hover:bg-primary-container"
                >
                  <Plus className="h-3.5 w-3.5" />
                  مقال جديد
                </Link>
              </div>
              <table className="mt-4 w-full text-start">
                <tbody>
                  {articlesRes?.items.slice(0, 4).map((a) => (
                    <tr key={a.id} className="border-b border-outline-variant/40 last:border-0">
                      <td className="px-5 py-3 text-body-md text-on-surface">{a.title}</td>
                      <td className="px-5 py-3">
                        <ArticleStatusChip status={a.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>

            <Card padded={false}>
              <div className="flex items-center justify-between p-5 pb-0">
                <h2 className="text-body-lg font-semibold text-on-surface">سجل النشاطات الأخير</h2>
              </div>
              <table className="mt-4 w-full text-start">
                <tbody>
                  {mockActivityLog.map((entry) => (
                    <tr key={entry.id} className="border-b border-outline-variant/40 last:border-0">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <AvatarInitial name={entry.userName} />
                          <span className="text-body-md text-on-surface">{entry.userName}</span>
                        </div>
                      </td>
                      <td className="px-2 py-3">
                        <StatusChip tone={actionLabels[entry.action].tone}>{actionLabels[entry.action].label}</StatusChip>
                      </td>
                      <td className="px-5 py-3 text-body-md text-on-surface-variant">{entry.target}</td>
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
