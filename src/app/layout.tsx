import type { Metadata } from "next";
import {
  Playfair_Display,
  Cormorant_Garamond,
  Inter,
} from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { SocialBar } from "@/components/layout/SocialBar";
import { Footer } from "@/components/layout/Footer";
import { MobileNav } from "@/components/layout/MobileNav";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { OrderModal } from "@/components/cart/OrderModal";
import { OrderConfirmation } from "@/components/cart/OrderConfirmation";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bruma Restaurante | Experiencias Gastronómicas Premium",
  description:
    "Experiencias gastronómicas memorables entre el mar, el fuego y la elegancia. Restaurante de alta cocina con ingredientes premium y cocina de autor.",
  keywords: [
    "restaurante premium",
    "alta cocina",
    "Bruma Restaurante",
    "gastronomía",
    "reservas",
  ],
  openGraph: {
    title: "Bruma Restaurante",
    description:
      "Experiencias gastronómicas memorables entre el mar, el fuego y la elegancia.",
    type: "website",
    locale: "es_CO",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${playfair.variable} ${cormorant.variable} ${inter.variable}`}
    >
      <body className="font-sans">
        <SocialBar />
        <Header />
        <main className="pb-20 md:pb-0">{children}</main>
        <Footer />
        <MobileNav />
        <CartDrawer />
        <OrderModal />
        <OrderConfirmation />
      </body>
    </html>
  );
}
