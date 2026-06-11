"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Reservas() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section
      id="reservas"
      className="relative bg-bruma-black-soft py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1920px] px-4 md:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl">
          <SectionHeading
            label="Reservas"
            title="Reserva tu mesa"
            description="Asegura tu lugar en una experiencia gastronómica inolvidable."
          />

          <FadeIn delay={0.2}>
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-sm border border-gold bg-bruma-surface p-6 md:p-10"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block font-sans text-xs uppercase tracking-wider text-bruma-muted">
                    Nombre
                  </label>
                  <Input placeholder="Tu nombre completo" required />
                </div>
                <div>
                  <label className="mb-2 block font-sans text-xs uppercase tracking-wider text-bruma-muted">
                    Teléfono
                  </label>
                  <Input type="tel" placeholder="+57 300 000 0000" required />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-3">
                <div>
                  <label className="mb-2 block font-sans text-xs uppercase tracking-wider text-bruma-muted">
                    Personas
                  </label>
                  <Input
                    type="number"
                    min={1}
                    max={20}
                    placeholder="2"
                    required
                  />
                </div>
                <div>
                  <label className="mb-2 block font-sans text-xs uppercase tracking-wider text-bruma-muted">
                    Fecha
                  </label>
                  <Input type="date" required />
                </div>
                <div>
                  <label className="mb-2 block font-sans text-xs uppercase tracking-wider text-bruma-muted">
                    Hora
                  </label>
                  <Input type="time" required />
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
              >
                {submitted ? "¡Reserva enviada!" : "Reservar"}
                {!submitted && <ArrowRight className="h-4 w-4" />}
              </Button>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
