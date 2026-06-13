"use client";

import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";
import { Button } from "@/components/ui/button";

export function NuestraEsencia() {
  return (
    <section
      id="nosotros"
      className="relative bg-branza-black py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1920px] px-4 md:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <FadeIn direction="right">
            <div>
              <span className="font-sans text-xs uppercase tracking-[0.3em] text-branza-warm">
                Nuestra Esencia
              </span>
              <h2 className="mt-4 font-display text-4xl font-light leading-tight text-branza-cream md:text-5xl lg:text-[3.5rem]">
                Un lugar para quedarse
              </h2>
              <p className="mt-6 font-sans text-base leading-relaxed text-branza-cream-muted md:text-lg">
                En Branza, creemos que la buena comida une. Nacimos del amor por
                las hamburguesas artesanales y las carnes a la parrilla, con un
                espíritu cercano y familiar que invita a volver una y otra vez.
              </p>
              <p className="mt-4 font-sans text-base leading-relaxed text-branza-cream-muted md:text-lg">
                Somos el punto de encuentro para compartir con amigos, familia
                o pareja. Cada plato está pensado para crear momentos
                memorables, con ingredientes frescos y el cuidado de quienes
                cocinan con pasión.
              </p>
              <a href="#experiencia" className="mt-8 inline-block">
                <Button variant="outline" size="md">
                  Conoce Más
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
            </div>
          </FadeIn>

          <FadeIn direction="left" delay={0.2}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-branza border border-warm">
              <div className="absolute inset-0 bg-gradient-to-br from-branza-green-dark via-branza-surface to-branza-black">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-warm bg-branza-black/40">
                      <svg
                        viewBox="0 0 64 64"
                        className="h-12 w-12 text-branza-warm/40"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1"
                      >
                        <ellipse cx="32" cy="40" rx="22" ry="8" />
                        <path d="M14 36c4-12 12-18 18-18s14 6 18 18" />
                        <path d="M22 28c2-6 6-10 10-10s8 4 10 10" />
                      </svg>
                    </div>
                    <p className="font-serif text-lg italic text-branza-muted/60">
                      Imagen próximamente
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-branza-black/60 to-transparent" />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
