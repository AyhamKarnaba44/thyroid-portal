import { useAsync } from "@/hooks/useAsync";
import { Card } from "@/components/ui/Card";
import { StatusChip } from "@/components/ui/StatusChip";
import { LoadingSkeleton } from "@/components/ui/States";
import { mockAdminUsers } from "@/services/mock/faq.mock";

const roleLabels: Record<string, string> = { admin: "مدير النظام", editor: "محرر", author: "كاتب" };

export function AdminUsersPage() {
  const { data: users, isLoading } = useAsync(async () => mockAdminUsers, []);

  return (
    <div>
      <h1 className="text-headline-lg font-bold text-on-surface">المستخدمون</h1>
      <p className="mt-1 text-body-md text-on-surface-variant">
        قائمة تجريبية بمستخدمي لوحة التحكم. لا يمكن حالياً إضافة أو حذف مستخدمين حقيقيين لأن هذه المرحلة تعمل بدون خادم فعلي.
      </p>

      {isLoading ? (
        <div className="mt-6">
          <LoadingSkeleton rows={2} />
        </div>
      ) : (
        <Card padded={false} className="mt-6">
          <table className="w-full text-start">
            <thead>
              <tr className="border-b border-outline-variant/60 text-label-md font-bold text-on-surface-variant">
                <th className="px-5 py-3">الاسم</th>
                <th className="px-2 py-3">البريد الإلكتروني</th>
                <th className="px-2 py-3">الصلاحية</th>
              </tr>
            </thead>
            <tbody>
              {users?.map((u, i) => (
                <tr key={u.id} className={`border-b border-outline-variant/40 last:border-0 ${i % 2 === 1 ? "bg-surface-container-low/40" : ""}`}>
                  <td className="px-5 py-3 text-body-md font-medium text-on-surface">{u.name}</td>
                  <td className="px-2 py-3 text-body-md text-on-surface-variant">{u.email}</td>
                  <td className="px-2 py-3">
                    <StatusChip tone={u.role === "admin" ? "primary" : "secondary"}>{roleLabels[u.role]}</StatusChip>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}
