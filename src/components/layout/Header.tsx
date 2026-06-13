"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useScrollHeader } from "@/hooks/useScrollHeader";
import { useHydrated } from "@/hooks/useHydrated";
import { useCartStore } from "@/store/cart";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#menu", label: "Menú" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#reservas", label: "Reservas" },
  { href: "#contacto", label: "Contacto" },
];

export function Header() {
  const scrolled = useScrollHeader();
  const [mobileOpen, setMobileOpen] = useState(false);
  const hydrated = useHydrated();
  const openCart = useCartStore((s) => s.openCart);
  const count = useCartStore((s) =>
    s.items.reduce((sum, i) => sum + i.cantidad, 0)
  );

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-warm bg-branza-black/85 backdrop-blur-xl shadow-premium"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1920px] items-center justify-between px-4 md:h-20 md:px-8 lg:px-12">
          <a href="#inicio" className="group flex flex-col">
            <span className="font-display text-lg tracking-[0.12em] text-branza-cream transition-colors group-hover:text-branza-warm md:text-xl">
              BRANZA
            </span>
            <span className="font-sans text-[8px] uppercase tracking-[0.25em] text-branza-muted transition-colors group-hover:text-branza-warm md:text-[9px]">
              Burger & Steakhouse
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-sans text-xs uppercase tracking-[0.2em] text-branza-cream-muted transition-colors duration-300 hover:text-branza-warm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 md:gap-4">
            <button
              onClick={openCart}
              className="group relative flex items-center gap-2 rounded-branza border border-warm px-3 py-2 font-sans text-xs uppercase tracking-[0.15em] text-branza-cream transition-all duration-300 hover:border-branza-green/40 hover:text-branza-warm hover:shadow-green-glow md:px-4"
              aria-label="Abrir carrito"
            >
              <ShoppingBag className="h-4 w-4 transition-transform duration-300 group-hover:scale-105" />
              <span className="hidden sm:inline">Carrito</span>
              {hydrated && count > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-branza-green text-[10px] font-bold text-branza-cream">
                  {count}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileOpen(true)}
              className="flex h-10 w-10 items-center justify-center text-branza-cream transition-colors hover:text-branza-warm lg:hidden"
              aria-label="Abrir menú"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-branza-black/80 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.4 }}
              className="fixed right-0 top-0 z-[70] flex h-full w-[280px] flex-col border-l border-warm bg-branza-green-dark p-8 lg:hidden"
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="mb-8 self-end text-branza-cream hover:text-branza-warm"
                aria-label="Cerrar menú"
              >
                <X className="h-6 w-6" />
              </button>
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-warm py-4 font-sans text-sm uppercase tracking-[0.2em] text-branza-cream transition-colors hover:text-branza-warm"
                >
                  {link.label}
                </motion.a>
              ))}
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
