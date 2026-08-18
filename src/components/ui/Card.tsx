import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padded?: boolean;
  hover?: boolean;
}

export function Card({ children, padded = true, hover = false, className = "", ...rest }: CardProps) {
  return (
    <div
      className={`rounded-lg border border-outline-variant/60 bg-surface-container-lowest ${padded ? "p-6" : ""} ${
        hover ? "transition-shadow hover:shadow-[0_8px_20px_-4px_rgba(0,40,105,0.08)]" : ""
      } ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
