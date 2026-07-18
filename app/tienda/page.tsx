import type { Metadata } from "next";
import Link from "next/link";
import { CAPSULES, PRODUCTS, getCapsule, type CapsuleSlug } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";

export const metadata: Metadata = {
  title: "Tienda",
  description:
    "Catálogo EDEN: colecciones Obsidiana, Granate, Rubí y Marfil. Vista previa Fase 1.",
};

export default async function TiendaPage({
  searchParams,
}: {
  searchParams: Promise<{ capsula?: string }>;
}) {
  const { capsula } = await searchParams;
  const activeCapsule = getCapsule(capsula ?? "")?.slug as
    | CapsuleSlug
    | undefined;

  const products = activeCapsule
    ? PRODUCTS.filter((p) => p.capsule === activeCapsule)
    : PRODUCTS;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header>
        <h1 className="font-serif text-4xl font-medium text-tinta sm:text-5xl">
          Tienda
        </h1>
        <p className="mt-2 max-w-lg text-sm text-cacao">
          {products.length}{" "}
          {products.length === 1 ? "pieza disponible" : "piezas"} en vista
          previa. Precios y disponibilidad se confirman con el inventario real.
        </p>
      </header>

      {/* Filtro por colección */}
      <nav
        id="capsulas"
        aria-label="Filtrar por colección"
        className="mt-6 flex flex-wrap gap-2"
      >
        <Link
          href="/tienda"
          aria-current={!activeCapsule}
          className={`inline-flex min-h-11 items-center rounded-xl border px-4 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-editorial ${
            !activeCapsule
              ? "border-tinta bg-tinta text-marfil"
              : "border-humo bg-white text-tinta hover:border-cacao"
          }`}
        >
          Todas
        </Link>
        {CAPSULES.map((c) => (
          <Link
            key={c.slug}
            href={`/tienda?capsula=${c.slug}`}
            aria-current={activeCapsule === c.slug}
            className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-editorial ${
              activeCapsule === c.slug
                ? "border-tinta bg-tinta text-marfil"
                : "border-humo bg-white text-tinta hover:border-cacao"
            }`}
          >
            <span
              aria-hidden
              className="h-2.5 w-2.5 rounded-full border border-humo"
              style={{ backgroundColor: c.swatch }}
            />
            {c.name}
          </Link>
        ))}
      </nav>

      {products.length > 0 ? (
        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-3">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} priority={i < 4} />
          ))}
        </div>
      ) : (
        /* Estado vacío real: colección sin piezas */
        <div className="mt-16 rounded-[18px] border border-humo bg-white/60 px-6 py-16 text-center">
          <p className="font-serif text-2xl text-tinta">
            Esta colección aún no tiene piezas publicadas.
          </p>
          <p className="mt-2 text-sm text-cacao">
            Vuelve pronto o explora el resto de la tienda.
          </p>
          <Link href="/tienda" className="btn-outline mt-6">
            Ver todas las piezas
          </Link>
        </div>
      )}
    </div>
  );
}
