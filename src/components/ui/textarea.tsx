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
          "flex min-h-[100px] w-full rounded-branza border border-warm bg-branza-surface px-4 py-3 font-sans text-sm text-branza-cream placeholder:text-branza-muted/60 transition-colors duration-300 focus:border-branza-green/50 focus:outline-none focus:ring-1 focus:ring-branza-green/20 resize-none",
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
