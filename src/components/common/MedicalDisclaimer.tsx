import { AlertTriangle } from "lucide-react";

export function MedicalDisclaimer({ message }: { message?: string }) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-error-container bg-error-container/50 p-4">
      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-on-error-container" />
      <div>
        <p className="text-label-md font-bold text-on-error-container">تنبيه طبي هام</p>
        <p className="mt-1 text-body-md text-on-error-container/90">
          {message ??
            "وجود أحد هذه الأعراض لا يعني بالضرورة وجود مرض في الغدة الدرقية. يجب استشارة طبيب مختص للتشخيص الدقيق وإجراء الفحوصات اللازمة."}
        </p>
      </div>
    </div>
  );
}
