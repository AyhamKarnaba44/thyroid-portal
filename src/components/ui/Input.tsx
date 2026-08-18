import { type InputHTMLAttributes, type ReactNode, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: ReactNode;
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ icon, label, error, className = "", id, ...rest }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={id} className="text-label-md font-medium text-on-surface-variant">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <span className="pointer-events-none absolute inset-y-0 end-3 flex items-center text-outline">{icon}</span>
          )}
          <input
            ref={ref}
            id={id}
            className={`h-12 w-full rounded-md border bg-surface-container-lowest px-4 text-body-md text-on-surface placeholder:text-outline focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20 ${
              icon ? "pe-11" : ""
            } ${error ? "border-error" : "border-outline-variant"} ${className}`}
            {...rest}
          />
        </div>
        {error && <span className="text-label-sm text-error">{error}</span>}
      </div>
    );
  }
);
Input.displayName = "Input";
