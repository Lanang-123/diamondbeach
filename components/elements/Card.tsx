import React from "react";
import { cn } from "@/utils/en";

// 1. Wrapper Utama Card
export const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        // rounded-xl (tidak terlalu membulat), shadow-sm (sangat tipis), border halus
        "bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden",
        // Efek transisi hover: melayang naik sedikit (-translate-y-1) dan shadow membesar
        "transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md",
        className
      )}
      {...props}
    />
  )
);
Card.displayName = "Card";

// 2. Bagian Header (Biasanya untuk Judul/Subtitle)
export const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex flex-col space-y-1.5 p-5", className)}
      {...props}
    />
  )
);
CardHeader.displayName = "CardHeader";

// 3. Teks Judul Card
export const CardTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn("font-heading font-bold text-xl text-primary leading-tight", className)}
      {...props}
    />
  )
);
CardTitle.displayName = "CardTitle";

// 4. Bagian Konten Utama (Isi Card)
export const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("p-5 pt-0", className)} {...props} />
  )
);
CardContent.displayName = "CardContent";

// 5. Bagian Footer (Biasanya untuk Tombol/Aksi)
export const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex items-center p-5 pt-0", className)}
      {...props}
    />
  )
);
CardFooter.displayName = "CardFooter";