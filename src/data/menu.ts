export type MenuCategory =
  | "hamburguesas"
  | "cortes"
  | "bebidas"
  | "postres"
  | "exotico";

export interface MenuProduct {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: MenuCategory;
}

export const MENU_CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: "hamburguesas", label: "Hamburguesas" },
  { id: "cortes", label: "Cortes de Carne" },
  { id: "bebidas", label: "Bebidas" },
  { id: "postres", label: "Postres" },
  { id: "exotico", label: "Exótico" },
];

export const MENU_PRODUCTS: MenuProduct[] = [
  // Hamburguesas
  {
    id: "hamburguesa_001",
    nombre: "Hamburguesa 1",
    descripcion: "Carne Angus, queso ahumado, cebolla caramelizada y salsa de la casa.",
    precio: 39000,
    categoria: "hamburguesas",
  },
  {
    id: "hamburguesa_002",
    nombre: "Hamburguesa 2",
    descripcion: "Doble carne, bacon crujiente, cheddar y mostaza artesanal.",
    precio: 42000,
    categoria: "hamburguesas",
  },
  {
    id: "hamburguesa_003",
    nombre: "Hamburguesa 3",
    descripcion: "Pollo marinado, aguacate, tomate confitado y alioli de trufa.",
    precio: 36000,
    categoria: "hamburguesas",
  },
  {
    id: "hamburguesa_004",
    nombre: "Hamburguesa 4",
    descripcion: "Cordero especiado, hummus, pepinillos y pan brioche tostado.",
    precio: 45000,
    categoria: "hamburguesas",
  },
  // Cortes de Carne
  {
    id: "corte_001",
    nombre: "Picanha Branza",
    descripcion: "Corte premium a la parrilla, chimichurri y papas rústicas.",
    precio: 68000,
    categoria: "cortes",
  },
  {
    id: "corte_002",
    nombre: "Ribeye 300g",
    descripcion: "Ribeye madurado, mantequilla de hierbas y vegetales asados.",
    precio: 75000,
    categoria: "cortes",
  },
  {
    id: "corte_003",
    nombre: "Tomahawk",
    descripcion: "Corte imponente para compartir, salsa de vino tinto reducido.",
    precio: 120000,
    categoria: "cortes",
  },
  {
    id: "corte_004",
    nombre: "Filete Mignon",
    descripcion: "El corte más tierno, reducción de oporto y puré trufado.",
    precio: 82000,
    categoria: "cortes",
  },
  // Bebidas
  {
    id: "bebida_001",
    nombre: "Old Fashioned Branza",
    descripcion: "Whisky premium, bitter artesanal, azúcar y twist de naranja.",
    precio: 28000,
    categoria: "bebidas",
  },
  {
    id: "bebida_002",
    nombre: "Negroni Clásico",
    descripcion: "Gin selecto, vermut rosso y Campari con hielo cristalino.",
    precio: 26000,
    categoria: "bebidas",
  },
  {
    id: "bebida_003",
    nombre: "Vino Tinto Reserva",
    descripcion: "Copa de Malbec cosecha especial, maridaje perfecto.",
    precio: 22000,
    categoria: "bebidas",
  },
  {
    id: "bebida_004",
    nombre: "Limonada de Hierbabuena",
    descripcion: "Refrescante, natural, con menta fresca y toque de miel.",
    precio: 12000,
    categoria: "bebidas",
  },
  // Postres
  {
    id: "postre_001",
    nombre: "Tarta de Chocolate",
    descripcion: "Chocolate belga 70%, crema de avellanas y frutos rojos.",
    precio: 18000,
    categoria: "postres",
  },
  {
    id: "postre_002",
    nombre: "Crème Brûlée",
    descripcion: "Clásica vainilla de Madagascar con caramelo crujiente.",
    precio: 16000,
    categoria: "postres",
  },
  {
    id: "postre_003",
    nombre: "Cheesecake de Maracuyá",
    descripcion: "Base de galleta, crema suave y coulis de maracuyá.",
    precio: 17000,
    categoria: "postres",
  },
  // Exótico
  {
    id: "exotico_001",
    nombre: "Pulpo a la Brasa",
    descripcion: "Pulpo tierno, papas confitadas y emulsión de azafrán.",
    precio: 58000,
    categoria: "exotico",
  },
  {
    id: "exotico_002",
    nombre: "Ceviche de Camarón",
    descripcion: "Camarones frescos, leche de tigre cítrica y maíz tostado.",
    precio: 42000,
    categoria: "exotico",
  },
  {
    id: "exotico_003",
    nombre: "Risotto de Hongos",
    descripcion: "Arroz arborio, mix de hongos silvestres y parmesano añejo.",
    precio: 38000,
    categoria: "exotico",
  },
  {
    id: "exotico_004",
    nombre: "Tataki de Atún",
    descripcion: "Atún sellado, salsa de soya reducida y sésamo tostado.",
    precio: 52000,
    categoria: "exotico",
  },
];

export function getProductsByCategory(category: MenuCategory): MenuProduct[] {
  return MENU_PRODUCTS.filter((p) => p.categoria === category);
}
