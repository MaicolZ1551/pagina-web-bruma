"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowLeft, MessageCircle } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  buildWhatsAppMessage,
  openWhatsAppOrder,
  type OrderType,
  type PaymentMethod,
} from "@/lib/whatsapp";

export function OrderModal() {
  const {
    isOrderModalOpen,
    closeOrderModal,
    items,
    getTotal,
    confirmOrder,
  } = useCartStore();

  const [orderType, setOrderType] = useState<OrderType>("restaurante");
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [mesa, setMesa] = useState("");
  const [direccion, setDireccion] = useState("");
  const [metodoPago, setMetodoPago] = useState<PaymentMethod>("efectivo");
  const [observaciones, setObservaciones] = useState("");

  const total = getTotal();
  const itemCount = items.reduce((sum, i) => sum + i.cantidad, 0);

  const resetForm = () => {
    setNombre("");
    setTelefono("");
    setMesa("");
    setDireccion("");
    setMetodoPago("efectivo");
    setObservaciones("");
    setOrderType("restaurante");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const customerData =
      orderType === "restaurante"
        ? { nombre, telefono, mesa, observaciones }
        : { nombre, telefono, direccion, metodoPago, observaciones };

    const message = buildWhatsAppMessage(
      orderType,
      customerData,
      items,
      total
    );

    openWhatsAppOrder(message);
    confirmOrder();
    resetForm();
  };

  const paymentMethods: { value: PaymentMethod; label: string }[] = [
    { value: "efectivo", label: "Efectivo" },
    { value: "transferencia", label: "Transferencia" },
    { value: "tarjeta", label: "Tarjeta" },
  ];

  return (
    <AnimatePresence>
      {isOrderModalOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-bruma-black/80 backdrop-blur-sm"
            onClick={closeOrderModal}
          />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-x-4 top-[5%] z-[110] mx-auto max-h-[90vh] max-w-lg overflow-y-auto rounded-sm border border-gold bg-bruma-surface shadow-premium md:inset-x-auto md:top-[10%]"
          >
            <div className="sticky top-0 flex items-center gap-4 border-b border-gold bg-bruma-surface px-6 py-5">
              <button
                onClick={closeOrderModal}
                className="text-bruma-muted transition-colors hover:text-bruma-gold"
                aria-label="Volver"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <h2 className="flex-1 font-display text-lg tracking-wide text-bruma-cream">
                Realizar Pedido
              </h2>
              <button
                onClick={closeOrderModal}
                className="text-bruma-muted transition-colors hover:text-bruma-gold"
                aria-label="Cerrar"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6">
              <div className="mb-6 flex rounded-sm border border-gold p-1">
                <button
                  type="button"
                  onClick={() => setOrderType("restaurante")}
                  className={`flex-1 rounded-sm py-3 font-sans text-xs uppercase tracking-wider transition-all duration-300 ${
                    orderType === "restaurante"
                      ? "bg-bruma-gold text-bruma-black"
                      : "text-bruma-muted hover:text-bruma-cream"
                  }`}
                >
                  En el Restaurante
                </button>
                <button
                  type="button"
                  onClick={() => setOrderType("domicilio")}
                  className={`flex-1 rounded-sm py-3 font-sans text-xs uppercase tracking-wider transition-all duration-300 ${
                    orderType === "domicilio"
                      ? "bg-bruma-gold text-bruma-black"
                      : "text-bruma-muted hover:text-bruma-cream"
                  }`}
                >
                  A Domicilio
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-2 block font-sans text-xs uppercase tracking-wider text-bruma-muted">
                    Nombre Completo
                  </label>
                  <Input
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Tu nombre"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block font-sans text-xs uppercase tracking-wider text-bruma-muted">
                    Teléfono
                  </label>
                  <Input
                    type="tel"
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                    placeholder="+57 300 000 0000"
                    required
                  />
                </div>

                {orderType === "restaurante" ? (
                  <div>
                    <label className="mb-2 block font-sans text-xs uppercase tracking-wider text-bruma-muted">
                      Número de Mesa
                    </label>
                    <Input
                      value={mesa}
                      onChange={(e) => setMesa(e.target.value)}
                      placeholder="Ej: 5"
                      required
                    />
                  </div>
                ) : (
                  <>
                    <div>
                      <label className="mb-2 block font-sans text-xs uppercase tracking-wider text-bruma-muted">
                        Dirección
                      </label>
                      <Input
                        value={direccion}
                        onChange={(e) => setDireccion(e.target.value)}
                        placeholder="Tu dirección de entrega"
                        required
                      />
                    </div>

                    <div>
                      <label className="mb-2 block font-sans text-xs uppercase tracking-wider text-bruma-muted">
                        Método de Pago
                      </label>
                      <div className="flex gap-2">
                        {paymentMethods.map((method) => (
                          <button
                            key={method.value}
                            type="button"
                            onClick={() => setMetodoPago(method.value)}
                            className={`flex-1 rounded-sm border py-2.5 font-sans text-xs uppercase tracking-wider transition-all duration-300 ${
                              metodoPago === method.value
                                ? "border-bruma-gold bg-bruma-gold/10 text-bruma-gold"
                                : "border-gold text-bruma-muted hover:text-bruma-cream"
                            }`}
                          >
                            {method.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <label className="mb-2 block font-sans text-xs uppercase tracking-wider text-bruma-muted">
                    Observaciones (Opcional)
                  </label>
                  <Textarea
                    value={observaciones}
                    onChange={(e) => setObservaciones(e.target.value)}
                    placeholder="Instrucciones especiales..."
                  />
                </div>
              </div>

              <div className="mt-6 rounded-sm border border-gold bg-bruma-black/40 p-4">
                <h3 className="font-serif text-base text-bruma-cream">
                  Resumen del pedido
                </h3>
                <p className="mt-1 font-sans text-sm text-bruma-muted">
                  {itemCount} {itemCount === 1 ? "producto" : "productos"}
                </p>
                <p className="mt-2 font-display text-xl text-bruma-gold">
                  {formatPrice(total)}
                </p>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="mt-6 w-full"
              >
                <MessageCircle className="h-5 w-5" />
                Enviar Pedido
              </Button>

              <p className="mt-3 text-center font-sans text-[11px] text-bruma-muted/60">
                Tu pedido se enviará por WhatsApp al restaurante
              </p>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
