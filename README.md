# EDEN — tienda (Fase 1: visual y navegable)

Tienda de lencería editorial desde Cali. Esta fase entrega la interfaz
completa y navegable con la estética EDEN (Obsidiana, Marfil, Oro tenue,
Vino profundo · Cormorant Garamond + Manrope), **sin** backend, pagos ni
inventario real.

> **Estado honesto de la Fase 1**
>
> - Todos los precios, SKUs, tallas reales, stock y fichas técnicas están
>   marcados `PENDIENTE_DE_INVENTARIO` en `lib/catalog.ts` y se muestran en
>   la UI como "por confirmar". No se inventó ningún dato comercial.
> - Solo existen los 5 conjuntos visibles en `assets/source_photography/`.
> - El checkout es **simulado**: Wompi y transferencia Davivienda aparecen
>   deshabilitados ("Se activa en Fase 2") y el único flujo activo no
>   procesa ni guarda nada.
> - No hay conexión a Supabase, Wompi, n8n, Vercel, correos ni claves.
> - `/admin` es demo visual sin autenticación (Fase 2: Magic Link +
>   `ADMIN_EMAILS`).
> - `robots: noindex` en toda la app: es una vista previa.

## Cómo ejecutar

Requisitos: Node 22+ y pnpm 9+.

```bash
pnpm install     # instala dependencias (permite el build de sharp)
pnpm dev         # http://localhost:3000
```

Otros comandos:

```bash
pnpm typecheck   # tsc --noEmit
pnpm build       # build de producción local (no desplegar)
pnpm start       # sirve el build local
```

## Pantallas

| Ruta | Qué es |
|---|---|
| `/` | Home editorial: hero oscuro, cápsulas, destacados, guía de talla, prueba social en estado vacío honesto |
| `/tienda` | Catálogo con filtro por cápsula (`?capsula=obsidiana\|granate\|rubi\|marfil`) y estado vacío real |
| `/producto/[slug]` | Ficha: galería swipe (móvil) / miniaturas (escritorio), selector de talla de referencia, piezas reales del conjunto |
| `/guia-de-tallas` | Cómo medirse + tabla con rangos "por confirmar" |
| `/bolsa` | Bolsa persistente (localStorage): editar talla/cantidad, quitar, resumen sin cifras inventadas |
| `/checkout` | Checkout de invitada visual; pagos reales deshabilitados; simulación sin datos |
| `/confirmacion` | Pantalla de pedido simulado (`EDEN-DEMO`) |
| `/admin` | Resumen operativo (contadores en 0 / colas vacías) |
| `/admin/productos` | Tabla de productos en BORRADOR con SKU/precio pendientes |
| `/admin/inventario` | Tabla de stock pendiente + tarjetas de import CSV y ajuste (Fase 2) |
| `/admin/pedidos` | Cola de pedidos con estado vacío honesto |

## Dónde vive cada cosa

- **Datos mock:** `lib/catalog.ts` — única fuente de la Fase 1; el bloque de
  cabecera explica las reglas `PENDIENTE_DE_INVENTARIO`.
- **Bolsa:** `lib/bag.tsx` (context + localStorage, máx. 3 por línea hasta
  tener stock real).
- **Tokens de marca:** `tailwind.config.ts` (paleta y fuentes según
  `docs/06_BRAND_SYSTEM.md`).
- **Fotos:** copiadas de `assets/source_photography/` a `public/products/`
  con nombres de catálogo. Los originales no se tocaron.
- **Logo:** `public/brand/eden-avatar.png` (favicon/avatar; el header usa
  wordmark tipográfico según la regla de marca).

## Fase 2 (no incluida a propósito)

Supabase (productos/variantes/pedidos + RLS), reserva atómica de stock,
Wompi sandbox + webhook verificado, transferencia Davivienda manual,
correos transaccionales, import CSV, autenticación de admin y despliegue.
Ver `docs/02_CLAUDE_FABLE_MASTER_PROMPT.md`.

## Archivos creados en Fase 1

```
package.json              pnpm-workspace.yaml       .gitignore
tsconfig.json             next.config.ts            postcss.config.mjs
tailwind.config.ts        README.md

app/layout.tsx            app/globals.css           app/page.tsx
app/not-found.tsx
app/tienda/page.tsx
app/producto/[slug]/page.tsx
app/guia-de-tallas/page.tsx
app/bolsa/page.tsx
app/checkout/page.tsx
app/confirmacion/page.tsx
app/admin/layout.tsx      app/admin/page.tsx
app/admin/productos/page.tsx
app/admin/inventario/page.tsx
app/admin/pedidos/page.tsx

components/PhaseBanner.tsx    components/Header.tsx
components/Footer.tsx         components/ProductCard.tsx
components/PendingPrice.tsx   components/ProductGallery.tsx
components/AddToBag.tsx       components/QuantityStepper.tsx
components/AdminNav.tsx

lib/catalog.ts            lib/bag.tsx

public/brand/eden-avatar.png
public/products/marfil-01..04.jpg
public/products/granate-01..04.jpg
public/products/obsidiana-encaje-01..02.jpg
public/products/obsidiana-malla-01.jpg
public/products/rubi-malla-01.jpg
```
