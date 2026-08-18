import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";

export function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-[600px] flex-col items-center px-4 py-24 text-center">
      <span className="text-headline-xl font-bold text-primary">404</span>
      <h1 className="mt-2 text-headline-lg font-bold text-on-surface">الصفحة غير موجودة</h1>
      <p className="mt-2 text-body-md text-on-surface-variant">الصفحة التي تبحث عنها غير موجودة أو تم نقلها.</p>
      <Link to="/" className="mt-6">
        <Button>العودة إلى الرئيسية</Button>
      </Link>
    </div>
  );
}
