import { Link } from "react-router-dom";

export function Logo({ variant = "light" }: { variant?: "light" | "dark" }) {
  const textColor = variant === "light" ? "text-on-surface" : "text-inverse-on-surface";
  return (
    <Link to="/" className="flex items-center gap-2" aria-label="درقية — الصفحة الرئيسية">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-on-primary">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
          <path
            d="M12 3c-2 2.2-4.5 3-6.5 2.2C4 8 4.5 11 7 13c-1 2.3-.4 4.7 1.5 6 1-1.4 2.2-2 3.5-2s2.5.6 3.5 2c1.9-1.3 2.5-3.7 1.5-6 2.5-2 3-5 1.5-7.8-2 .8-4.5 0-6.5-2.2Z"
            fill="currentColor"
          />
        </svg>
      </span>
      <span className={`text-headline-md font-bold ${textColor}`}>درقية</span>
    </Link>
  );
}
