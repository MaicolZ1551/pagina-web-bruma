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
  { href: "#experiencia", label: "Experiencia" },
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
            ? "bg-bruma-black/80 backdrop-blur-xl border-b border-gold shadow-premium"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1920px] items-center justify-between px-4 md:h-20 md:px-8 lg:px-12">
          <a
            href="#inicio"
            className="font-display text-lg tracking-[0.15em] text-bruma-cream transition-colors hover:text-bruma-gold md:text-xl"
          >
            BRUMA
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-sans text-xs uppercase tracking-[0.2em] text-bruma-muted transition-colors duration-300 hover:text-bruma-gold"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={openCart}
              className="group relative flex items-center gap-2 font-sans text-xs uppercase tracking-[0.15em] text-bruma-cream transition-colors duration-300 hover:text-bruma-gold"
              aria-label="Abrir carrito"
            >
              <ShoppingBag className="h-5 w-5 transition-transform duration-300 group-hover:scale-105" />
              <span className="hidden sm:inline">Carrito</span>
              {hydrated && count > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-bruma-gold text-[10px] font-bold text-bruma-black">
                  {count}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileOpen(true)}
              className="flex h-10 w-10 items-center justify-center text-bruma-cream transition-colors hover:text-bruma-gold lg:hidden"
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
              className="fixed inset-0 z-[60] bg-bruma-black/80 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.4 }}
              className="fixed right-0 top-0 z-[70] flex h-full w-[280px] flex-col border-l border-gold bg-bruma-surface p-8 lg:hidden"
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="mb-8 self-end text-bruma-cream hover:text-bruma-gold"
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
                  className="border-b border-gold py-4 font-sans text-sm uppercase tracking-[0.2em] text-bruma-cream transition-colors hover:text-bruma-gold"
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
