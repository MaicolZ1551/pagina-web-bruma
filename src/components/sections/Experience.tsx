"use client";

import { Beef, Flame, Users, Star } from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";

const values = [
  {
    icon: Beef,
    title: "Ingredientes Frescos",
    description: "Seleccionamos los mejores insumos para cada hamburguesa y corte.",
  },
  {
    icon: Flame,
    title: "Sabor que Une",
    description: "Recetas que conectan personas alrededor de la mesa.",
  },
  {
    icon: Users,
    title: "Para Compartir en Familia",
    description: "Un lugar pensado para disfrutar con amigos y seres queridos.",
  },
  {
    icon: Star,
    title: "Experiencia Branza",
    description: "Ambiente acogedor, servicio cercano y momentos memorables.",
  },
];

export function Experience() {
  return (
    <section
      id="experiencia"
      className="relative bg-branza-black-soft py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1920px] px-4 md:px-8 lg:px-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {values.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.1} direction="up">
              <div className="group flex h-full flex-col items-center rounded-branza border border-warm bg-branza-green-dark px-6 py-8 text-center transition-all duration-500 hover:border-branza-green/40 hover:shadow-green-glow hover:scale-[1.02] md:px-8 md:py-10">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-warm transition-all duration-500 group-hover:border-branza-green group-hover:shadow-green-glow">
                  <item.icon
                    className="h-6 w-6 text-branza-warm"
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="font-sans text-xs uppercase tracking-[0.15em] text-branza-cream md:text-sm">
                  {item.title}
                </h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-branza-muted">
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
