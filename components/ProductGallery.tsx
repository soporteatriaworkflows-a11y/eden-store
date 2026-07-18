"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductImage } from "@/lib/catalog";

/**
 * Galería de ficha: swipe con scroll-snap en móvil,
 * imagen principal + miniaturas en escritorio.
 */
export function ProductGallery({
  images,
  productName,
}: {
  images: ProductImage[];
  productName: string;
}) {
  const [active, setActive] = useState(0);

  return (
    <div>
      {/* Móvil: carrusel swipe */}
      <div
        className="flex snap-x snap-mandatory gap-2 overflow-x-auto md:hidden"
        aria-label={`Galería de ${productName}`}
      >
        {images.map((img, i) => (
          <div
            key={img.src}
            className="relative aspect-product w-[85%] flex-none snap-center overflow-hidden rounded-[20px] bg-cacao/10"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              priority={i === 0}
              sizes="85vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {/* Escritorio: principal + miniaturas */}
      <div className="hidden md:block">
        <div className="relative aspect-product overflow-hidden rounded-[20px] bg-cacao/10">
          <Image
            src={images[active].src}
            alt={images[active].alt}
            fill
            priority
            sizes="(max-width: 1024px) 50vw, 40vw"
            className="object-cover"
          />
        </div>
        {images.length > 1 && (
          <div className="mt-3 grid grid-cols-4 gap-3">
            {images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Ver imagen ${i + 1} de ${productName}`}
                aria-current={i === active}
                className={`relative aspect-product overflow-hidden rounded-xl bg-cacao/10 transition-opacity duration-editorial ${
                  i === active
                    ? "ring-1 ring-oro"
                    : "opacity-70 hover:opacity-100"
                }`}
              >
                <Image
                  src={img.src}
                  alt=""
                  fill
                  sizes="10vw"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
