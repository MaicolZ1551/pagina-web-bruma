"use client";

import { Leaf, ChefHat, Sparkles, HeartHandshake } from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";

const experiences = [
  {
    icon: Leaf,
    title: "Ingredientes Premium",
    description:
      "Seleccionamos los mejores productos del mar y la tierra para cada creación.",
  },
  {
    icon: ChefHat,
    title: "Cocina de Autor",
    description:
      "Técnicas refinadas y recetas únicas que definen nuestra identidad culinaria.",
  },
  {
    icon: Sparkles,
    title: "Experiencia Exclusiva",
    description:
      "Un ambiente íntimo y sofisticado diseñado para momentos inolvidables.",
  },
  {
    icon: HeartHandshake,
    title: "Atención Personalizada",
    description:
      "Servicio impecable que anticipa cada detalle de tu visita.",
  },
];

export function Experience() {
  return (
    <section
      id="experiencia"
      className="relative bg-bruma-black-soft py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1920px] px-4 md:px-8 lg:px-12">
        <SectionHeading
          label="La Experiencia"
          title="Más que una cena, un ritual"
          description="Cada detalle está pensado para elevar tu experiencia gastronómica a un nivel excepcional."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {experiences.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.1} direction="up">
              <div className="group flex h-full flex-col items-center rounded-sm border border-gold bg-bruma-surface p-8 text-center transition-all duration-500 hover:border-bruma-gold/40 hover:bg-bruma-surface-hover hover:shadow-gold-glow hover:scale-[1.02] md:p-10">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-bruma-gold/30 bg-bruma-black transition-all duration-500 group-hover:border-bruma-gold group-hover:shadow-gold-glow">
                  <item.icon className="h-7 w-7 text-bruma-gold" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-xl text-bruma-cream md:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-4 font-sans text-sm leading-relaxed text-bruma-muted">
                  {item.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
