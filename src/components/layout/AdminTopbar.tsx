import { Bell, Search, LogOut, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";

const roleLabels: Record<string, string> = {
  admin: "مدير النظام",
  editor: "محرر",
  author: "كاتب",
};

export function AdminTopbar({ onMenuClick }: { onMenuClick: () => void }) {
  const { session, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    showToast("تم تسجيل الخروج بنجاح");
    navigate("/admin/login");
  };

  return (
    <header className="flex h-16 items-center justify-between gap-3 border-b border-outline-variant/60 bg-surface-container-lowest px-4 sm:px-6">
      <button
        onClick={onMenuClick}
        aria-label="فتح قائمة التنقل"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-low lg:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="relative hidden max-w-sm flex-1 sm:block">
        <Search className="pointer-events-none absolute inset-y-0 end-3 my-auto h-4 w-4 text-outline" />
        <input
          type="search"
          placeholder="ابحث هنا..."
          className="h-10 w-full rounded-md border border-outline-variant bg-surface-container-low pe-10 ps-4 text-body-md text-on-surface placeholder:text-outline focus:border-secondary focus:outline-none"
        />
      </div>

      <div className="flex items-center gap-4">
        <button
          aria-label="الإشعارات"
          className="relative flex h-9 w-9 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-low"
        >
          <Bell className="h-4.5 w-4.5" />
          <span className="absolute end-2 top-2 h-2 w-2 rounded-full bg-error" />
        </button>

        {session && (
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-fixed text-label-md font-semibold text-on-primary-fixed">
              {session.user.name.replace("د. ", "").charAt(0)}
            </div>
            <div className="hidden text-end sm:block">
              <p className="text-label-md font-semibold text-on-surface leading-tight">{session.user.name}</p>
              <p className="text-label-sm text-on-surface-variant leading-tight">{roleLabels[session.user.role]}</p>
            </div>
          </div>
        )}

        <button
          onClick={handleLogout}
          aria-label="تسجيل الخروج"
          className="flex h-9 w-9 items-center justify-center rounded-full text-on-surface-variant hover:bg-error-container hover:text-on-error-container"
        >
          <LogOut className="h-4.5 w-4.5" />
        </button>
      </div>
    </header>
  );
}
