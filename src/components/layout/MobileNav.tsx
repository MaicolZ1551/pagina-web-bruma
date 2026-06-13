"use client";

import { Home, UtensilsCrossed, ShoppingBag, Calendar } from "lucide-react";
import { useHydrated } from "@/hooks/useHydrated";
import { useCartStore } from "@/store/cart";

const navItems = [
  { href: "#inicio", icon: Home, label: "Inicio" },
  { href: "#menu", icon: UtensilsCrossed, label: "Menú" },
  { href: "#cart", icon: ShoppingBag, label: "Carrito", isCart: true },
  { href: "#reservas", icon: Calendar, label: "Reservas" },
];

export function MobileNav() {
  const hydrated = useHydrated();
  const openCart = useCartStore((s) => s.openCart);
  const itemCount = useCartStore((s) =>
    s.items.reduce((sum, i) => sum + i.cantidad, 0)
  );

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-warm bg-branza-black/95 backdrop-blur-xl md:hidden">
      <div className="flex items-center justify-around px-2 py-2">
        {navItems.map((item) => {
          if (item.isCart) {
            return (
              <button
                key={item.label}
                onClick={openCart}
                className="relative flex flex-col items-center gap-1 px-3 py-2 text-branza-muted transition-colors hover:text-branza-warm"
              >
                <item.icon className="h-5 w-5" />
                <span className="font-sans text-[10px] uppercase tracking-wider">
                  {item.label}
                </span>
                {hydrated && itemCount > 0 && (
                  <span className="absolute right-1 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-branza-green text-[9px] font-bold text-branza-cream">
                    {itemCount}
                  </span>
                )}
              </button>
            );
          }

          return (
            <a
              key={item.label}
              href={item.href}
              className="flex flex-col items-center gap-1 px-3 py-2 text-branza-muted transition-colors hover:text-branza-warm"
            >
              <item.icon className="h-5 w-5" />
              <span className="font-sans text-[10px] uppercase tracking-wider">
                {item.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
