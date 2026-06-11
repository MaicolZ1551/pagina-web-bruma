"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[100px] w-full rounded-sm border border-gold bg-bruma-surface px-4 py-3 font-sans text-sm text-bruma-cream placeholder:text-bruma-muted/60 transition-colors duration-300 focus:border-bruma-gold/50 focus:outline-none focus:ring-1 focus:ring-bruma-gold/20 resize-none",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";

export { Textarea };
