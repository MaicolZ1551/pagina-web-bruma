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
          "inline-flex items-center justify-center gap-2 font-sans font-medium tracking-wide transition-all duration-300 disabled:pointer-events-none disabled:opacity-50",
          variant === "primary" &&
            "bg-bruma-gold text-bruma-black hover:bg-bruma-gold-light hover:shadow-gold-glow hover:scale-[1.02]",
          variant === "outline" &&
            "border border-bruma-gold/40 text-bruma-gold bg-transparent hover:bg-bruma-gold/10 hover:border-bruma-gold hover:shadow-gold-glow hover:scale-[1.02]",
          variant === "ghost" &&
            "text-bruma-cream hover:text-bruma-gold hover:bg-bruma-gold/5",
          size === "sm" && "px-4 py-2 text-xs uppercase",
          size === "md" && "px-6 py-3 text-sm uppercase",
          size === "lg" && "px-8 py-4 text-sm uppercase",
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
