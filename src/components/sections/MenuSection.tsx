"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import {
  MENU_CATEGORIES,
  getProductsByCategory,
  type MenuCategory,
} from "@/data/menu";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";

export function MenuSection() {
  const [activeCategory, setActiveCategory] =
    useState<MenuCategory>("hamburguesas");
  const addItem = useCartStore((s) => s.addItem);
  const products = getProductsByCategory(activeCategory);

  return (
    <section
      id="menu"
      className="relative bg-bruma-black-muted py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1920px] px-4 md:px-8 lg:px-12">
        <SectionHeading
          label="Menú"
          title="Nuestra carta"
          description="Descubre nuestra selección de platos elaborados con pasión y los mejores ingredientes."
        />

        <FadeIn delay={0.1}>
          <div className="mb-10 flex gap-2 overflow-x-auto pb-2 scrollbar-hide md:justify-center md:gap-3">
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative shrink-0 px-4 py-2.5 font-sans text-xs uppercase tracking-[0.15em] transition-colors duration-300 md:px-6 md:text-sm ${
                  activeCategory === cat.id
                    ? "text-bruma-gold"
                    : "text-bruma-muted hover:text-bruma-cream"
                }`}
              >
                {cat.label}
                {activeCategory === cat.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-px bg-bruma-gold"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
        </FadeIn>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {products.map((product, i) => (
              <FadeIn key={product.id} delay={i * 0.05} direction="up">
                <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-gold bg-bruma-surface transition-all duration-500 hover:border-bruma-gold/40 hover:shadow-premium hover:scale-[1.01]">
                  <div className="relative aspect-[4/3] bg-gradient-to-br from-bruma-surface-elevated to-bruma-black">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="h-16 w-16 rounded-full border border-bruma-gold/20 bg-bruma-black/40" />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5 md:p-6">
                    <h3 className="font-serif text-lg text-bruma-cream md:text-xl">
                      {product.nombre}
                    </h3>
                    <p className="mt-2 flex-1 font-sans text-sm leading-relaxed text-bruma-muted">
                      {product.descripcion}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="font-sans text-base font-medium text-bruma-gold">
                        {formatPrice(product.precio)}
                      </span>
                      <button
                        onClick={() =>
                          addItem({
                            id: product.id,
                            nombre: product.nombre,
                            precio: product.precio,
                          })
                        }
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-bruma-gold text-bruma-black transition-all duration-300 hover:bg-bruma-gold-light hover:scale-105 hover:shadow-gold-glow"
                        aria-label={`Agregar ${product.nombre} al pedido`}
                      >
                        <Plus className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </article>
              </FadeIn>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
