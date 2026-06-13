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
      className="relative bg-branza-black-muted py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1920px] px-4 md:px-8 lg:px-12">
        <SectionHeading
          label="Menú"
          title="Nuestra carta"
          description="Descubre nuestra selección de hamburguesas, carnes y bebidas elaboradas con pasión."
        />

        <FadeIn delay={0.1}>
          <div className="mb-10 flex gap-1 overflow-x-auto pb-2 scrollbar-hide md:justify-center md:gap-2">
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative shrink-0 px-4 py-2.5 font-sans text-xs uppercase tracking-[0.15em] transition-colors duration-300 md:px-5 md:text-sm ${
                  activeCategory === cat.id
                    ? "text-branza-warm"
                    : "text-branza-muted hover:text-branza-cream"
                }`}
              >
                {cat.label}
                {activeCategory === cat.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-px bg-branza-warm"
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
            className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
          >
            {products.map((product, i) => (
              <FadeIn key={product.id} delay={i * 0.05} direction="up">
                <article className="group flex h-full flex-col overflow-hidden rounded-branza border border-warm bg-branza-green-dark transition-all duration-500 hover:border-branza-green/40 hover:shadow-green-glow hover:scale-[1.01]">
                  <div className="relative aspect-[4/3] bg-gradient-to-br from-branza-surface-elevated via-branza-green-dark to-branza-black">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-warm/50 bg-branza-black/30">
                        <div className="h-6 w-6 rounded-full border border-branza-warm/30" />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-4 md:p-5">
                    <h3 className="font-sans text-sm uppercase tracking-wide text-branza-cream md:text-base">
                      {product.nombre}
                    </h3>
                    <p className="mt-2 flex-1 font-sans text-xs leading-relaxed text-branza-muted md:text-sm">
                      {product.descripcion}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="font-sans text-sm font-medium text-branza-warm md:text-base">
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
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-warm bg-branza-green text-branza-cream transition-all duration-300 hover:bg-branza-green-secondary hover:scale-105 hover:shadow-green-glow"
                        aria-label={`Agregar ${product.nombre} al pedido`}
                      >
                        <Plus className="h-4 w-4" />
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
