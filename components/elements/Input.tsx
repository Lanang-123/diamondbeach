import React, { useId } from "react";
import { cn } from "@/utils/en";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const uniqueId = useId(); 
    const generatedId = id || uniqueId;

    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={generatedId}
            className="text-sm font-bold text-primary"
          >
            {label}
          </label>
        )}
        <input
          id={generatedId}
          ref={ref}
          className={cn(
            "flex w-full rounded-xl border bg-white px-4 py-3 text-sm font-medium text-primary-dark transition-colors",
            "placeholder:text-neutral-brand/60 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary",
            "disabled:cursor-not-allowed disabled:bg-slate-100 disabled:opacity-50",
            error ? "border-red-500 focus:ring-red-500/50" : "border-slate-200",
            className
          )}
          {...props}
        />
        {error && (
          <span className="text-xs font-semibold text-red-500 mt-1">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";