import Image from "next/image";
import Link from "next/link";
import { CAPSULES, PRODUCTS, productsByCapsule } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";

const CAPSULE_COVERS: Record<string, string> = {
  obsidiana: "/products/obsidiana-encaje-01.jpg",
  granate: "/products/granate-02.jpg",
  rubi: "/products/rubi-malla-01.jpg",
  marfil: "/products/marfil-03.jpg",
};

export default function HomePage() {
  const destacados = PRODUCTS.filter((p) => p.destacado);

  return (
    <>
      {/* Hero editorial oscuro: una sola frase + CTA, con marco redondeado */}
      <section className="px-3 pt-3 sm:px-4">
        <div className="relative isolate min-h-[80dvh] overflow-hidden rounded-[20px] bg-obsidiana">
        <Image
          src="/products/granate-01.jpg"
          alt="Conjunto de encaje vino de la colección Granate sobre muro de ladrillo con luz cálida"
          fill
          priority
          sizes="100vw"
          className="object-cover object-top opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidiana via-obsidiana/40 to-obsidiana/20" />
        <div className="relative mx-auto flex min-h-[80dvh] max-w-6xl flex-col justify-end px-4 pb-16 pt-24 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-oro">
            Colecciones Obsidiana · Granate · Rubí · Marfil
          </p>
          <h1 className="mt-4 max-w-xl font-serif text-5xl font-medium leading-[1.05] text-marfil sm:text-6xl">
            Para vestir lo que eliges sentir.
          </h1>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/tienda" className="btn-primary bg-marfil !text-tinta hover:bg-humo">
              Ver la tienda
            </Link>
            <Link href="/guia-de-tallas" className="btn-on-dark">
              Encuentra tu ajuste
            </Link>
          </div>
        </div>
        </div>
      </section>

      {/* Franja de promesa — solo afirmaciones reales */}
      <section className="border-b border-humo/60 bg-marfil">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 text-center sm:grid-cols-3 sm:px-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-tinta">
              Envíos desde Cali
            </p>
            <p className="mt-1 text-sm text-cacao">
              Detalle de coberturas y tiempos en Fase 2.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-tinta">
              Colecciones curadas
            </p>
            <p className="mt-1 text-sm text-cacao">
              Pocas piezas, elegidas con calma.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-tinta">
              Compra con calma
            </p>
            <p className="mt-1 text-sm text-cacao">
              Guía de tallas clara antes de decidir.
            </p>
          </div>
        </div>
      </section>

      {/* Grilla de colecciones */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-serif text-3xl font-medium text-tinta sm:text-4xl">
              Las colecciones
            </h2>
            <p className="mt-1 text-sm text-cacao">Explora por color.</p>
          </div>
          <Link
            href="/tienda"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-cacao hover:text-tinta"
          >
            Ver todo
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {CAPSULES.map((capsule) => {
            const count = productsByCapsule(capsule.slug).length;
            return (
              <Link
                key={capsule.slug}
                href={`/tienda?capsula=${capsule.slug}`}
                className="group relative aspect-[3/4] overflow-hidden rounded-[20px] bg-obsidiana"
              >
                <Image
                  src={CAPSULE_COVERS[capsule.slug]}
                  alt={`Colección ${capsule.name}: ${capsule.tagline}`}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover opacity-80 transition-transform duration-editorial group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidiana/85 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-serif text-2xl font-medium text-marfil">
                    {capsule.name}
                  </p>
                  <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-marfil/70">
                    {count} {count === 1 ? "pieza" : "piezas"}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Piezas destacadas */}
      <section className="bg-white/60">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-serif text-3xl font-medium text-tinta sm:text-4xl">
            Piezas de esta temporada
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-3">
            {destacados.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA guía de tallas */}
      <section className="px-3 sm:px-4">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 rounded-[20px] bg-obsidiana px-6 py-14 sm:px-10 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-serif text-3xl font-medium text-marfil sm:text-4xl">
              Encuentra tu ajuste
            </h2>
            <p className="mt-2 max-w-md text-sm text-marfil/70">
              Cuatro medidas, cinco minutos. La talla correcta cambia el
              ritual completo.
            </p>
          </div>
          <Link href="/guia-de-tallas" className="btn-on-dark">
            Ir a la guía de tallas
          </Link>
        </div>
      </section>

      {/* Prueba social — estado vacío honesto */}
      <section className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6">
        <h2 className="font-serif text-2xl font-medium text-tinta">
          Lo que dicen quienes visten EDEN
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-cacao">
          Este espacio se llenará con opiniones reales de clientas después del
          lanzamiento. No publicamos reseñas inventadas.
        </p>
      </section>
    </>
  );
}
