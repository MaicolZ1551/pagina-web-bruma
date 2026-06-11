import { Hero } from "@/components/sections/Hero";
import { Experience } from "@/components/sections/Experience";
import { NuestraEsencia } from "@/components/sections/NuestraEsencia";
import { MenuSection } from "@/components/sections/MenuSection";
import { Reservas } from "@/components/sections/Reservas";
import { Contacto } from "@/components/sections/Contacto";

export default function Home() {
  return (
    <>
      <Hero />
      <Experience />
      <NuestraEsencia />
      <MenuSection />
      <Reservas />
      <Contacto />
    </>
  );
}
