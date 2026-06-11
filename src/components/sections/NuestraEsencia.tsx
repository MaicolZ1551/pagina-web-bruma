"use client";

import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";
import { Button } from "@/components/ui/button";

export function NuestraEsencia() {
  return (
    <section
      id="nosotros"
      className="relative bg-bruma-black py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1920px] px-4 md:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <FadeIn direction="right">
            <div>
              <span className="font-sans text-xs uppercase tracking-[0.3em] text-bruma-gold">
                Nuestra Esencia
              </span>
              <h2 className="mt-4 font-display text-4xl font-light leading-tight text-bruma-cream md:text-5xl lg:text-[3.5rem]">
                Cocina que deja huella
              </h2>
              <p className="mt-6 font-sans text-base leading-relaxed text-bruma-muted md:text-lg">
                En Bruma, cada plato cuenta una historia. Nacimos del amor por el
                mar y la pasión por el fuego, fusionando técnicas ancestrales con
                una visión contemporánea que redefine la alta gastronomía.
              </p>
              <p className="mt-4 font-sans text-base leading-relaxed text-bruma-muted md:text-lg">
                Nuestro equipo de chefs trabaja con ingredientes de origen
                responsable, seleccionados personalmente para garantizar la máxima
                calidad en cada bocado. Creemos que comer bien es un arte, y cada
                visita debe ser una experiencia sensorial completa.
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
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-gold">
              <div className="absolute inset-0 bg-gradient-to-br from-bruma-surface via-bruma-surface-elevated to-bruma-black">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="mx-auto mb-6 h-24 w-24 rounded-full border border-bruma-gold/30 bg-bruma-black/50" />
                    <p className="font-serif text-lg italic text-bruma-muted/60">
                      Imagen decorativa
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-bruma-black/60 to-transparent" />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
