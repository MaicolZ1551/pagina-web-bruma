"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { Button } from "@/components/ui/button";

export function OrderConfirmation() {
  const { isOrderConfirmed, resetOrderConfirmation } = useCartStore();

  return (
    <AnimatePresence>
      {isOrderConfirmed && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-branza-black/90 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[130] flex items-center justify-center p-4"
          >
            <div className="w-full max-w-md rounded-branza border border-warm bg-branza-green-dark p-8 text-center md:p-12">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-branza-green bg-branza-green/10"
              >
                <Check className="h-10 w-10 text-branza-green" strokeWidth={1.5} />
              </motion.div>

              <h2 className="font-display text-2xl text-branza-warm md:text-3xl">
                ¡Pedido Enviado!
              </h2>
              <p className="mt-4 font-sans text-sm leading-relaxed text-branza-muted md:text-base">
                Tu pedido ha sido enviado correctamente por WhatsApp.
              </p>

              <Button
                variant="outline"
                size="lg"
                className="mt-8"
                onClick={() => {
                  resetOrderConfirmation();
                  window.location.hash = "inicio";
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                Volver al Inicio
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
