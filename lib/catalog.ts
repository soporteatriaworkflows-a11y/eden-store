/**
 * ============================================================================
 * CATÁLOGO MOCK — FASE 1 · PENDIENTE_DE_INVENTARIO
 * ============================================================================
 * Única fuente de datos de la Fase 1 visual. Reglas (docs/02, docs/04):
 *
 * - Solo existen las prendas visibles en `assets/source_photography/`.
 *   No se inventan prendas, colores, telas, precios, SKUs, stock ni tallas.
 * - Todo dato comercial desconocido queda marcado PENDIENTE_DE_INVENTARIO
 *   y la UI lo muestra como "por confirmar". El CSV de inventario real
 *   (Fase A del dueño) reemplazará este archivo vía import a Supabase.
 * - Las tallas listadas en SIZE_PREVIEW son SOLO referencia visual para el
 *   selector; no representan stock ni curva de tallas real.
 * ============================================================================
 */

export const PENDIENTE_DE_INVENTARIO = "PENDIENTE_DE_INVENTARIO" as const;
export type Pendiente = typeof PENDIENTE_DE_INVENTARIO;

/** Referencia visual del selector de talla. NO es la curva real. */
export const SIZE_PREVIEW = ["S", "M", "L"] as const;
export type SizePreview = (typeof SIZE_PREVIEW)[number];

export type CapsuleSlug = "obsidiana" | "granate" | "rubi" | "marfil";

export interface Capsule {
  slug: CapsuleSlug;
  name: string;
  /** Hex de la paleta de marca asociado a la cápsula (docs/06). */
  swatch: string;
  tagline: string;
}

/** Cápsulas actuales — etiquetas editables, nunca nombres irreversibles. */
export const CAPSULES: Capsule[] = [
  {
    slug: "obsidiana",
    name: "Obsidiana",
    swatch: "#120E0D",
    tagline: "Negro profundo, encaje y malla.",
  },
  {
    slug: "granate",
    name: "Granate",
    swatch: "#6F1F35",
    tagline: "Vino profundo en encaje pestañeado.",
  },
  {
    slug: "rubi",
    name: "Rubí",
    swatch: "#B64252",
    tagline: "Rojo vivo en malla estructurada.",
  },
  {
    slug: "marfil",
    name: "Marfil",
    swatch: "#F7F2EC",
    tagline: "Blanco cálido, malla y ligas.",
  },
];

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  /** Id interno de Fase 1 (no es SKU). */
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  capsule: CapsuleSlug;
  /** Color visible en la fotografía real. */
  color: string;
  /** Piezas visibles en la fotografía real. */
  pieces: string[];
  images: ProductImage[];
  /** Precio COP — lo define el inventario real. */
  priceCop: Pendiente;
  /** SKU — lo define el inventario real. */
  sku: Pendiente;
  /** Stock — lo define el inventario real. */
  stock: Pendiente;
  /** Composición y cuidado — los define el inventario real. */
  composition: Pendiente;
  care: Pendiente;
  destacado: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: "eden-f1-001",
    slug: "conjunto-malla-marfil",
    name: "Conjunto de malla — Marfil",
    subtitle: "Bustier de malla con copa estructurada y panty con ligas",
    capsule: "marfil",
    color: "Marfil",
    pieces: [
      "Bustier de malla con copa y tirantes graduables",
      "Panty de malla con tiras dobles graduables",
      "Ligas de pierna graduables",
    ],
    images: [
      {
        src: "/products/marfil-01.jpg",
        alt: "Conjunto de malla marfil: bustier con copa y panty con ligas, luz cálida sobre muro de ladrillo",
      },
      {
        src: "/products/marfil-02.jpg",
        alt: "Detalle del bustier de malla marfil con vivos satinados",
      },
      {
        src: "/products/marfil-03.jpg",
        alt: "Vista frontal del conjunto de malla marfil con ligas",
      },
      {
        src: "/products/marfil-04.jpg",
        alt: "Conjunto de malla marfil con ligas de pierna graduables",
      },
    ],
    priceCop: PENDIENTE_DE_INVENTARIO,
    sku: PENDIENTE_DE_INVENTARIO,
    stock: PENDIENTE_DE_INVENTARIO,
    composition: PENDIENTE_DE_INVENTARIO,
    care: PENDIENTE_DE_INVENTARIO,
    destacado: true,
  },
  {
    id: "eden-f1-002",
    slug: "conjunto-encaje-granate",
    name: "Conjunto de encaje — Granate",
    subtitle: "Brasier de encaje con tiras, liguero y panty",
    capsule: "granate",
    color: "Vino",
    pieces: [
      "Brasier de encaje con arco y tiras satinadas",
      "Liguero de encaje con herrajes dorados",
      "Panty de encaje",
      "Ligas de pierna de encaje",
    ],
    images: [
      {
        src: "/products/granate-01.jpg",
        alt: "Conjunto de encaje vino: brasier con tiras y liguero, retrato con luz cálida",
      },
      {
        src: "/products/granate-02.jpg",
        alt: "Vista frontal del brasier de encaje vino con tiras satinadas",
      },
      {
        src: "/products/granate-03.jpg",
        alt: "Detalle del encaje pestañeado del brasier vino",
      },
      {
        src: "/products/granate-04.jpg",
        alt: "Detalle posterior del liguero de encaje vino con ligas de pierna",
      },
    ],
    priceCop: PENDIENTE_DE_INVENTARIO,
    sku: PENDIENTE_DE_INVENTARIO,
    stock: PENDIENTE_DE_INVENTARIO,
    composition: PENDIENTE_DE_INVENTARIO,
    care: PENDIENTE_DE_INVENTARIO,
    destacado: true,
  },
  {
    id: "eden-f1-003",
    slug: "conjunto-encaje-obsidiana",
    name: "Conjunto de encaje — Obsidiana",
    subtitle: "Brasier de encaje con tiras y panty de talle alto",
    capsule: "obsidiana",
    color: "Negro",
    pieces: [
      "Brasier de encaje negro con tiras",
      "Panty de encaje de talle alto",
      "Ligas de pierna de encaje",
    ],
    images: [
      {
        src: "/products/obsidiana-encaje-01.jpg",
        alt: "Conjunto de encaje negro: brasier con tiras y panty de talle alto",
      },
      {
        src: "/products/obsidiana-encaje-02.jpg",
        alt: "Conjunto de encaje negro con ligas, luz lateral cálida",
      },
    ],
    priceCop: PENDIENTE_DE_INVENTARIO,
    sku: PENDIENTE_DE_INVENTARIO,
    stock: PENDIENTE_DE_INVENTARIO,
    composition: PENDIENTE_DE_INVENTARIO,
    care: PENDIENTE_DE_INVENTARIO,
    destacado: true,
  },
  {
    id: "eden-f1-004",
    slug: "conjunto-malla-obsidiana",
    name: "Conjunto de malla — Obsidiana",
    subtitle: "Bustier de malla negra y panty con herrajes",
    capsule: "obsidiana",
    color: "Negro",
    pieces: [
      "Bustier de malla negra con copa y vivos satinados",
      "Panty de malla con herrajes dorados",
    ],
    images: [
      {
        src: "/products/obsidiana-malla-01.jpg",
        alt: "Conjunto de malla negra: bustier con copa estructurada y panty con herrajes",
      },
    ],
    priceCop: PENDIENTE_DE_INVENTARIO,
    sku: PENDIENTE_DE_INVENTARIO,
    stock: PENDIENTE_DE_INVENTARIO,
    composition: PENDIENTE_DE_INVENTARIO,
    care: PENDIENTE_DE_INVENTARIO,
    destacado: false,
  },
  {
    id: "eden-f1-005",
    slug: "conjunto-malla-rubi",
    name: "Conjunto de malla — Rubí",
    subtitle: "Bustier de malla roja y panty con ligas",
    capsule: "rubi",
    color: "Rojo",
    pieces: [
      "Bustier de malla roja con copa y vivos satinados",
      "Panty de malla con tiras graduables",
      "Ligas de pierna graduables",
    ],
    images: [
      {
        src: "/products/rubi-malla-01.jpg",
        alt: "Conjunto de malla roja: bustier estructurado y panty con ligas, luz de atardecer",
      },
    ],
    priceCop: PENDIENTE_DE_INVENTARIO,
    sku: PENDIENTE_DE_INVENTARIO,
    stock: PENDIENTE_DE_INVENTARIO,
    composition: PENDIENTE_DE_INVENTARIO,
    care: PENDIENTE_DE_INVENTARIO,
    destacado: false,
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getCapsule(slug: string): Capsule | undefined {
  return CAPSULES.find((c) => c.slug === slug);
}

export function productsByCapsule(slug: CapsuleSlug): Product[] {
  return PRODUCTS.filter((p) => p.capsule === slug);
}
