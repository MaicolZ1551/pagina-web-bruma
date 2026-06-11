"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    getSubtotal,
    getTotal,
    openOrderModal,
  } = useCartStore();

  const subtotal = getSubtotal();
  const total = getTotal();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[80] bg-bruma-black/70 backdrop-blur-sm"
            onClick={closeCart}
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed right-0 top-0 z-[90] flex h-full w-full max-w-md flex-col border-l border-gold bg-bruma-surface shadow-premium"
          >
            <div className="flex items-center justify-between border-b border-gold px-6 py-5">
              <h2 className="font-display text-xl tracking-wide text-bruma-cream">
                Tu Carrito
              </h2>
              <button
                onClick={closeCart}
                className="text-bruma-muted transition-colors hover:text-bruma-gold"
                aria-label="Cerrar carrito"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-serif text-lg text-bruma-muted">
                    Tu carrito está vacío
                  </p>
                  <p className="mt-2 font-sans text-sm text-bruma-muted/60">
                    Explora nuestro menú y agrega tus favoritos
                  </p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center gap-4 rounded-sm border border-gold bg-bruma-black/40 p-4"
                    >
                      <div className="flex-1 min-w-0">
                        <h3 className="truncate font-serif text-base text-bruma-cream">
                          {item.nombre}
                        </h3>
                        <p className="mt-1 font-sans text-sm text-bruma-gold">
                          {formatPrice(item.precio)}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.cantidad - 1)
                          }
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-gold text-bruma-muted transition-colors hover:text-bruma-gold"
                          aria-label="Disminuir cantidad"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center font-sans text-sm text-bruma-cream">
                          {item.cantidad}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.cantidad + 1)
                          }
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-gold text-bruma-muted transition-colors hover:text-bruma-gold"
                          aria-label="Aumentar cantidad"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="ml-1 text-bruma-muted transition-colors hover:text-red-400"
                          aria-label="Eliminar producto"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-gold px-6 py-6">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-sans text-sm text-bruma-muted">
                    Subtotal
                  </span>
                  <span className="font-sans text-sm text-bruma-cream">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-serif text-lg text-bruma-cream">
                    Total
                  </span>
                  <span className="font-display text-xl text-bruma-gold">
                    {formatPrice(total)}
                  </span>
                </div>
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={openOrderModal}
                >
                  Realizar Pedido
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
