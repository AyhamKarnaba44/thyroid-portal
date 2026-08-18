import { type ButtonHTMLAttributes, type ReactNode, forwardRef } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "outline";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconPosition?: "start" | "end";
  isLoading?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary: "bg-primary text-on-primary hover:bg-primary-container disabled:bg-outline-variant",
  secondary: "bg-secondary text-on-secondary hover:opacity-90 disabled:bg-outline-variant",
  outline: "border border-outline-variant text-on-surface bg-transparent hover:bg-surface-container-low",
  ghost: "bg-transparent text-primary hover:bg-surface-container-low",
  danger: "bg-error text-on-error hover:opacity-90 disabled:bg-outline-variant",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-8 px-3 text-label-md gap-1.5",
  md: "h-11 px-5 text-label-md gap-2",
  lg: "h-12 px-6 text-body-md gap-2",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", icon, iconPosition = "start", isLoading, disabled, className = "", children, ...rest }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={`inline-flex items-center justify-center rounded-md font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
        {...rest}
      >
        {isLoading ? (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden />
        ) : (
          icon && iconPosition === "start" && icon
        )}
        {children}
        {!isLoading && icon && iconPosition === "end" && icon}
      </button>
    );
  }
);
Button.displayName = "Button";
