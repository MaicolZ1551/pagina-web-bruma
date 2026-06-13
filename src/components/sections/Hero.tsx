"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      <motion.div style={{ y }} className="absolute inset-0">
        <div className="relative h-full w-full">
          <Image
            src="/images/hero.png"
            alt="Interior de Branza Burger & Steakhouse"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-branza-black via-branza-black/85 to-branza-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-branza-black via-branza-black/20 to-branza-black/50" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto w-full max-w-[1920px] px-4 pt-28 md:px-8 lg:px-12"
      >
        <div className="max-w-2xl lg:max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <h1 className="font-display text-[2.75rem] font-light leading-[1.05] text-branza-cream sm:text-[3.5rem] md:text-[4.5rem] lg:text-[5.5rem]">
              <span className="block tracking-wide">SABORES QUE</span>
              <span className="block tracking-wide">TE HACEN</span>
              <span className="mt-1 block font-script text-[4.5rem] leading-none text-branza-green sm:text-[5.5rem] md:text-[7rem] lg:text-[8rem]">
                volver
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-6 max-w-md font-sans text-base leading-relaxed text-branza-cream-muted md:mt-8 md:text-lg"
          >
            Hamburguesas artesanales, carnes premium y momentos para compartir.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4 md:mt-10"
          >
            <a href="#menu">
              <Button variant="outline" size="lg">
                Ver Menú
                <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
            <a href="#reservas">
              <Button variant="outline" size="lg">
                Reservar Mesa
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
        <div className="h-10 w-6 rounded-full border border-warm p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="mx-auto h-2 w-1 rounded-full bg-branza-warm"
          />
        </div>
        <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-branza-muted">
          Desliza para descubrir
        </span>
      </motion.div>
    </section>
  );
}
