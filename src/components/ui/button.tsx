"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-branza font-sans font-medium tracking-wide transition-all duration-300 disabled:pointer-events-none disabled:opacity-50",
          variant === "primary" &&
            "bg-branza-green text-branza-cream hover:bg-branza-green-secondary hover:shadow-green-glow hover:scale-[1.02]",
          variant === "outline" &&
            "border border-warm text-branza-cream bg-transparent hover:border-branza-green/50 hover:bg-branza-green/10 hover:shadow-green-glow hover:scale-[1.02]",
          variant === "ghost" &&
            "text-branza-cream hover:text-branza-warm hover:bg-branza-green/5",
          size === "sm" && "px-4 py-2 text-xs uppercase",
          size === "md" && "px-6 py-3 text-sm uppercase",
          size === "lg" && "px-8 py-4 text-sm uppercase tracking-[0.1em]",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
