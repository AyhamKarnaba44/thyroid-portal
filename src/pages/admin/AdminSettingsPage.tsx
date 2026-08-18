import { Card } from "@/components/ui/Card";

export function AdminSettingsPage() {
  return (
    <div>
      <h1 className="text-headline-lg font-bold text-on-surface">الإعدادات</h1>
      <p className="mt-1 text-body-md text-on-surface-variant">إعدادات عامة للمنصة.</p>

      <Card className="mt-6 max-w-lg">
        <p className="text-body-md text-on-surface-variant">
          هذا القسم مخصص لإعدادات المنصة العامة (اسم الموقع، الشعار، معلومات التواصل...). سيتم ربطه ببيانات حقيقية
          عند إضافة خادم فعلي في مرحلة لاحقة من المشروع.
        </p>
      </Card>
    </div>
  );
}
