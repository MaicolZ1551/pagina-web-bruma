"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RESTAURANT_INFO } from "@/config/restaurant";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src="/images/hero.png"
          alt="Plato premium de Bruma Restaurante"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-bruma-black via-bruma-black/80 to-bruma-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-bruma-black via-transparent to-bruma-black/60" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto w-full max-w-[1920px] px-4 pt-24 md:px-8 lg:px-12"
      >
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-4 font-sans text-xs uppercase tracking-[0.35em] text-bruma-gold md:text-sm"
          >
            {RESTAURANT_INFO.tagline}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="font-display text-[4.5rem] font-light leading-[0.9] text-bruma-cream sm:text-[5.5rem] md:text-[7rem] lg:text-[8rem] xl:text-[7.5rem]"
          >
            BRUMA
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-2 font-serif text-2xl italic tracking-[0.3em] text-bruma-muted md:text-3xl"
          >
            Restaurante
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-8 max-w-lg font-sans text-base leading-relaxed text-bruma-muted md:text-lg"
          >
            Experiencias gastronómicas memorables entre el mar, el fuego y la
            elegancia.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <a href="#menu">
              <Button variant="primary" size="lg">
                Ver Menú
                <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
            <a href="#reservas">
              <Button variant="outline" size="lg">
                Reservar Mesa
                <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <div className="h-10 w-6 rounded-full border border-bruma-gold/40 p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="mx-auto h-2 w-1 rounded-full bg-bruma-gold"
          />
        </div>
        <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-bruma-muted">
          Desliza para descubrir
        </span>
      </motion.div>
    </section>
  );
}
