import { ImagePlus } from "lucide-react";
import { EmptyState } from "@/components/ui/States";

export function AdminMediaPage() {
  return (
    <div>
      <h1 className="text-headline-lg font-bold text-on-surface">مكتبة الوسائط</h1>
      <p className="mt-1 text-body-md text-on-surface-variant">إدارة الصور والملفات المستخدمة عبر المقالات والصفحات.</p>

      <div className="mt-6">
        <EmptyState
          icon={<ImagePlus className="h-6 w-6" />}
          title="لا توجد وسائط بعد"
          description="رفع الملفات الحقيقي غير مفعّل في هذه المرحلة (Frontend بدون خادم). سيتم تفعيله عند ربط المنصة بخدمة تخزين فعلية."
        />
      </div>
    </div>
  );
}
