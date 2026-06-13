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
          "flex h-12 w-full rounded-branza border border-warm bg-branza-surface px-4 py-2 font-sans text-sm text-branza-cream placeholder:text-branza-muted/60 transition-colors duration-300 focus:border-branza-green/50 focus:outline-none focus:ring-1 focus:ring-branza-green/20",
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
