import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS, getCapsule, getProduct } from "@/lib/catalog";
import { ProductGallery } from "@/components/ProductGallery";
import { ProductCard } from "@/components/ProductCard";
import { PendingPrice } from "@/components/PendingPrice";
import { AddToBag } from "@/components/AddToBag";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Pieza no encontrada" };
  return { title: product.name, description: product.subtitle };
}

export default async function ProductoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const capsule = getCapsule(product.capsule);
  const related = PRODUCTS.filter(
    (p) => p.capsule === product.capsule && p.slug !== product.slug,
  ).slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <nav aria-label="Ruta" className="text-xs text-cacao">
        <Link href="/tienda" className="hover:text-tinta">
          Tienda
        </Link>{" "}
        /{" "}
        <Link
          href={`/tienda?capsula=${product.capsule}`}
          className="hover:text-tinta"
        >
          {capsule?.name}
        </Link>
      </nav>

      <div className="mt-4 grid gap-8 md:grid-cols-2 md:gap-12">
        <ProductGallery images={product.images} productName={product.name} />

        <div className="md:max-w-md">
          <p className="text-[11px] uppercase tracking-[0.18em] text-oro">
            Colección {capsule?.name}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-medium leading-tight text-tinta sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-2 text-sm text-cacao">{product.subtitle}</p>
          <div className="mt-4">
            <PendingPrice className="text-base" />
            <p className="mt-1 text-xs text-cacao/80">
              El precio final en COP se publica al confirmar el inventario.
            </p>
          </div>

          <div className="mt-6">
            <AddToBag productSlug={product.slug} />
          </div>

          <div className="mt-8 divide-y divide-humo border-y border-humo">
            <section className="py-4">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-tinta">
                El conjunto incluye
              </h2>
              <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-cacao">
                {product.pieces.map((piece) => (
                  <li key={piece}>{piece}</li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-cacao/70">
                Según fotografía real de la pieza. Color: {product.color}.
              </p>
            </section>

            <section className="py-4">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-tinta">
                Composición y cuidado
              </h2>
              <p className="mt-2 text-sm text-cacao">
                <span className="tag-pendiente">Por confirmar</span>{" "}
                <span className="ml-1">
                  Tela, composición y cuidado se publican con la ficha técnica
                  del inventario.
                </span>
              </p>
            </section>

            <section className="py-4">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-tinta">
                Envío
              </h2>
              <p className="mt-2 text-sm text-cacao">
                Envíos desde Cali. Tarifas y tiempos por transportadora se
                confirman en Fase 2.
              </p>
            </section>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-serif text-2xl font-medium text-tinta sm:text-3xl">
            Descubre la colección
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
