import type { ReactNode } from "react";

export function CoverImage({
  src,
  alt,
  fallback,
  className = "",
}: {
  src?: string;
  alt: string;
  fallback: ReactNode;
  className?: string;
}) {
  if (src) {
    return <img src={src} alt={alt} className={`h-full w-full object-cover ${className}`} loading="lazy" />;
  }
  return <>{fallback}</>;
}
