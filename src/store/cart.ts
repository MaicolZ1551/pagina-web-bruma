import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  id: string;
  nombre: string;
  precio: number;
  cantidad: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  isOrderModalOpen: boolean;
  isOrderConfirmed: boolean;
  addItem: (item: Omit<CartItem, "cantidad">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, cantidad: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  openOrderModal: () => void;
  closeOrderModal: () => void;
  confirmOrder: () => void;
  resetOrderConfirmation: () => void;
  getSubtotal: () => number;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      isOrderModalOpen: false,
      isOrderConfirmed: false,

      addItem: (item) => {
        const existing = get().items.find((i) => i.id === item.id);
        if (existing) {
          set({
            items: get().items.map((i) =>
              i.id === item.id ? { ...i, cantidad: i.cantidad + 1 } : i
            ),
          });
        } else {
          set({ items: [...get().items, { ...item, cantidad: 1 }] });
        }
      },

      removeItem: (id) => {
        set({ items: get().items.filter((i) => i.id !== id) });
      },

      updateQuantity: (id, cantidad) => {
        if (cantidad <= 0) {
          get().removeItem(id);
          return;
        }
        set({
          items: get().items.map((i) =>
            i.id === id ? { ...i, cantidad } : i
          ),
        });
      },

      clearCart: () => set({ items: [] }),

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      openOrderModal: () => set({ isOrderModalOpen: true, isOpen: false }),
      closeOrderModal: () => set({ isOrderModalOpen: false }),
      confirmOrder: () =>
        set({ isOrderModalOpen: false, isOrderConfirmed: true, items: [] }),
      resetOrderConfirmation: () => set({ isOrderConfirmed: false }),

      getSubtotal: () =>
        get().items.reduce((sum, i) => sum + i.precio * i.cantidad, 0),

      getTotal: () => get().getSubtotal(),

      getItemCount: () =>
        get().items.reduce((sum, i) => sum + i.cantidad, 0),
    }),
    {
      name: "bruma-cart",
      partialize: (state) => ({ items: state.items }),
    }
  )
);
