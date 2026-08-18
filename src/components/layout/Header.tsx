import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Search, Menu, X, Globe } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { Button } from "@/components/ui/Button";

const navLinks = [
  { to: "/", label: "الرئيسية" },
  { to: "/diseases", label: "الأمراض" },
  { to: "/symptoms", label: "الأعراض" },
  { to: "/articles", label: "المقالات" },
  { to: "/faq", label: "الأسئلة الشائعة" },
  { to: "/about", label: "من نحن" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 border-b border-outline-variant/60 bg-surface/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 md:px-8">
        <Logo />

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `text-label-md font-medium transition-colors ${
                  isActive ? "text-primary" : "text-on-surface-variant hover:text-on-surface"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            aria-label="بحث"
            className="hidden h-9 w-9 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-low sm:flex"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            aria-label="English"
            className="hidden items-center gap-1 rounded-full px-2 py-1 text-label-sm text-on-surface-variant hover:bg-surface-container-low sm:flex"
          >
            <Globe className="h-3.5 w-3.5" />
            EN
          </button>
          <Button size="sm" className="hidden sm:inline-flex" onClick={() => navigate("/diseases")}>
            استكشف الأمراض
          </Button>
          <button
            aria-label="فتح القائمة"
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-on-surface lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-outline-variant/60 bg-surface px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2.5 text-body-md font-medium ${
                    isActive ? "bg-surface-container-low text-primary" : "text-on-surface-variant"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
