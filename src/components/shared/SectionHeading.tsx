"use client";

import { FadeIn } from "./FadeIn";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  label,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <FadeIn className={cn("mb-12 md:mb-16", className)}>
      <div
        className={cn(
          "flex flex-col gap-4",
          align === "center" && "items-center text-center",
          align === "left" && "items-start text-left"
        )}
      >
        <span className="font-sans text-xs uppercase tracking-[0.3em] text-branza-warm">
          {label}
        </span>
        <h2 className="font-display text-4xl font-light leading-tight text-branza-cream md:text-5xl lg:text-[3.5rem]">
          {title}
        </h2>
        {description && (
          <p className="max-w-2xl font-sans text-base leading-relaxed text-branza-cream-muted md:text-lg">
            {description}
          </p>
        )}
      </div>
    </FadeIn>
  );
}
