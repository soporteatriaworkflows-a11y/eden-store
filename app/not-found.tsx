import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-oro">
        404
      </p>
      <h1 className="mt-3 font-serif text-4xl font-medium text-tinta">
        Esta página no existe
      </h1>
      <p className="mt-3 text-sm text-cacao">
        Quizá la pieza cambió de lugar. La tienda sigue aquí.
      </p>
      <Link href="/tienda" className="btn-primary mt-8">
        Ir a la tienda
      </Link>
    </div>
  );
}
