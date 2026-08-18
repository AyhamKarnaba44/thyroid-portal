import { Link } from "react-router-dom";
import { Globe, Share2 } from "lucide-react";
import { Logo } from "@/components/common/Logo";

const columns = [
  {
    title: "روابط سريعة",
    links: [
      { to: "/", label: "الرئيسية" },
      { to: "/diseases", label: "الأمراض" },
      { to: "/articles", label: "المقالات" },
      { to: "/faq", label: "الأسئلة الشائعة" },
    ],
  },
  {
    title: "معلومات طبية",
    links: [
      { to: "/about", label: "مصادرنا" },
      { to: "/policy", label: "سياسة المحتوى" },
      { to: "/disclaimer", label: "إخلاء المسؤولية" },
    ],
  },
  {
    title: "قانوني",
    links: [
      { to: "/privacy", label: "سياسة الخصوصية" },
      { to: "/terms", label: "شروط الاستخدام" },
      { to: "/contact", label: "اتصل بنا" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-outline-variant/60 bg-surface-container-low">
      <div className="mx-auto max-w-[1200px] px-4 py-12 md:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-3 max-w-xs text-body-md text-on-surface-variant">
              المنصة التعليمية الأولى المتخصصة في أمراض الغدة الدرقية في العالم العربي.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <button aria-label="اللغة" className="flex h-9 w-9 items-center justify-center rounded-full border border-outline-variant text-on-surface-variant hover:bg-surface-container">
                <Globe className="h-4 w-4" />
              </button>
              <button aria-label="مشاركة" className="flex h-9 w-9 items-center justify-center rounded-full border border-outline-variant text-on-surface-variant hover:bg-surface-container">
                <Share2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-label-md font-semibold text-on-surface">{col.title}</h3>
              <ul className="mt-3 flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-body-md text-on-surface-variant hover:text-primary">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-outline-variant/60">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-4 py-4 text-label-sm text-on-surface-variant sm:flex-row sm:items-center sm:justify-between md:px-8">
          <p>تنبيه: المعلومات الواردة في الموقع لأغراض تعليمية فقط ولا تغني عن استشارة الطبيب المختص.</p>
          <p>© 2026 درقية، جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
