import { NavLink } from "react-router-dom";
import {
  LayoutGrid,
  FileText,
  Stethoscope,
  Activity,
  Tags,
  UserSquare2,
  HelpCircle,
  Headphones,
  Users,
  Settings,
  X,
} from "lucide-react";
import { Logo } from "@/components/common/Logo";

const navItems = [
  { to: "/admin", label: "الرئيسية", icon: LayoutGrid, end: true },
  { to: "/admin/articles", label: "المقالات", icon: FileText },
  { to: "/admin/diseases", label: "الأمراض", icon: Stethoscope },
  { to: "/admin/symptoms", label: "الأعراض", icon: Activity },
  { to: "/admin/categories", label: "التصنيفات", icon: Tags },
  { to: "/admin/authors", label: "الكتاب والأطباء", icon: UserSquare2 },
  { to: "/admin/faq", label: "الأسئلة الشائعة", icon: HelpCircle },
  { to: "/admin/media", label: "الوسائط", icon: Headphones },
  { to: "/admin/users", label: "المستخدمون", icon: Users },
  { to: "/admin/settings", label: "الإعدادات", icon: Settings },
];

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav className="flex flex-1 flex-col gap-1">
      {navItems.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-md px-3 py-2.5 text-label-md font-medium transition-colors ${
              isActive ? "bg-primary text-on-primary" : "text-on-surface-variant hover:bg-surface-container-low"
            }`
          }
        >
          <Icon className="h-4.5 w-4.5 shrink-0" />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

/** Permanent sidebar, visible from the lg breakpoint up. */
export function AdminSidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-s border-outline-variant/60 bg-surface-container-lowest px-4 py-6 lg:flex lg:flex-col">
      <div className="px-2 pb-6">
        <Logo />
      </div>
      <NavList />
    </aside>
  );
}

/** Slide-over drawer used on mobile/tablet, toggled from AdminTopbar's menu button. */
export function AdminMobileSidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-inverse-surface/50" onClick={onClose} aria-hidden />
      <div className="relative flex h-full w-72 max-w-[80vw] flex-col bg-surface-container-lowest px-4 py-6 shadow-2xl">
        <div className="mb-6 flex items-center justify-between px-2">
          <Logo />
          <button
            onClick={onClose}
            aria-label="إغلاق القائمة"
            className="flex h-9 w-9 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-low"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <NavList onNavigate={onClose} />
      </div>
    </div>
  );
}
