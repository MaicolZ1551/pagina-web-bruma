"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-12 w-full rounded-sm border border-gold bg-bruma-surface px-4 py-2 font-sans text-sm text-bruma-cream placeholder:text-bruma-muted/60 transition-colors duration-300 focus:border-bruma-gold/50 focus:outline-none focus:ring-1 focus:ring-bruma-gold/20",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";

export { Input };
