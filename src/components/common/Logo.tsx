import { Link } from "react-router-dom";
import logoIcon from "@/assets/logo-icon.png";

export function Logo({ variant = "light" }: { variant?: "light" | "dark" }) {
  const textColor = variant === "light" ? "text-on-surface" : "text-inverse-on-surface";
  return (
    <Link to="/" className="flex items-center gap-2" aria-label="درقية — الصفحة الرئيسية">
      <img src={logoIcon} alt="" className="h-9 w-9 object-contain" width={36} height={36} />
      <span className={`text-headline-md font-bold ${textColor}`}>درقية</span>
    </Link>
  );
}
