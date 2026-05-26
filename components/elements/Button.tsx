import React from "react";
import { cn } from "@/utils/en";
import { Spinner } from "./Spinner";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    // Definisi variasi warna (menggunakan palet Wonderful Diamond Beach)
    const variants = {
      primary: "bg-primary text-tertiary hover:bg-primary-light border border-transparent shadow-md hover:shadow-lg",
      secondary: "bg-secondary text-primary-dark hover:bg-[#b08c4b] border border-transparent shadow-md hover:shadow-lg",
      outline: "bg-transparent text-primary border-2 border-primary hover:bg-tertiary",
      ghost: "bg-transparent text-primary hover:bg-primary/10",
    };

    // Definisi variasi ukuran
    const sizes = {
      sm: "py-1.5 px-3 text-xs",
      md: "py-2.5 px-6 text-sm",
      lg: "py-3.5 px-8 text-base",
    };

    return (
      <button
        ref={ref}
        disabled={isLoading || disabled}
        className={cn(
          "inline-flex items-center justify-center font-bold rounded-full transition-all duration-300 active:scale-95 disabled:opacity-70 disabled:pointer-events-none tracking-wide",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {isLoading && <Spinner size="sm" className="mr-2" />}
        {!isLoading && leftIcon && <span className="mr-2">{leftIcon}</span>}
        {children}
        {!isLoading && rightIcon && <span className="ml-2">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = "Button";