import { RESTAURANT_WHATSAPP } from "@/config/restaurant";
import type { CartItem } from "@/store/cart";
import { formatPrice } from "@/lib/utils";

export type OrderType = "restaurante" | "domicilio";

export type PaymentMethod = "efectivo" | "transferencia" | "tarjeta";

export interface RestaurantOrderData {
  nombre: string;
  telefono: string;
  mesa?: string;
  observaciones?: string;
}

export interface DeliveryOrderData {
  nombre: string;
  telefono: string;
  direccion: string;
  metodoPago: PaymentMethod;
  observaciones?: string;
}

export function buildWhatsAppMessage(
  orderType: OrderType,
  customerData: RestaurantOrderData | DeliveryOrderData,
  items: CartItem[],
  total: number
): string {
  const tipoPedido =
    orderType === "restaurante" ? "En el restaurante" : "A domicilio";

  let message = `━━━━━━━━━━━━━━

BRANZA BURGER & STEAKHOUSE

Tipo de pedido:
${tipoPedido}

Datos del cliente

Nombre:
${customerData.nombre}

Teléfono:
${customerData.telefono}
`;

  if (orderType === "restaurante") {
    const data = customerData as RestaurantOrderData;
    message += `
Mesa:
${data.mesa || "No especificada"}
`;
  } else {
    const data = customerData as DeliveryOrderData;
    const metodoLabels: Record<PaymentMethod, string> = {
      efectivo: "Efectivo",
      transferencia: "Transferencia",
      tarjeta: "Tarjeta",
    };
    message += `
Dirección:
${data.direccion}

Método de pago:
${metodoLabels[data.metodoPago]}
`;
  }

  message += `
Productos:
`;

  items.forEach((item) => {
    message += `\n• ${item.nombre} x${item.cantidad}`;
  });

  message += `

Total:
${formatPrice(total)}
`;

  const observaciones = customerData.observaciones?.trim();
  if (observaciones) {
    message += `
Observaciones:
${observaciones}
`;
  }

  message += `
━━━━━━━━━━━━━━`;

  return message;
}

export function openWhatsAppOrder(message: string): void {
  if (!RESTAURANT_WHATSAPP) {
    console.warn(
      "RESTAURANT_WHATSAPP no configurado. Agregar el número en src/config/restaurant.ts"
    );
    return;
  }

  const encoded = encodeURIComponent(message);
  const url = `https://wa.me/${RESTAURANT_WHATSAPP}?text=${encoded}`;
  window.open(url, "_blank");
}
