import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/catalog";
import { getCapsule } from "@/lib/catalog";
import { PendingPrice } from "@/components/PendingPrice";

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const capsule = getCapsule(product.capsule);
  const cover = product.images[0];

  return (
    <Link
      href={`/producto/${product.slug}`}
      className="group block focus-visible:ring-offset-0"
    >
      <div className="relative aspect-product overflow-hidden rounded-[20px] bg-cacao/10">
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          priority={priority}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-editorial group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-3 space-y-1">
        <p className="text-[11px] uppercase tracking-[0.16em] text-oro">
          {capsule?.name}
        </p>
        <h3 className="font-serif text-xl font-medium leading-snug text-tinta">
          {product.name}
        </h3>
        <p className="text-xs text-cacao">{product.color}</p>
        <PendingPrice />
      </div>
    </Link>
  );
}
