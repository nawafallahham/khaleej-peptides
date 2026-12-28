"use client";

import Link from "next/link";
import { useState } from "react";
import { FOCUS_META, FORM_LABEL, coverImage, formatLabel, formatPrice, fromPrice, type Product } from "@/lib/products";
import { ratingForProduct } from "@/lib/reviews";
import { useStore } from "@/lib/store";
import { ProductPhoto } from "./ProductPhoto";
import { StarIcon } from "./icons";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useStore();
  const [variant, setVariant] = useState(product.variants[0]);
  const rating = ratingForProduct(product.id);
  const href = `/shop/${product.id}`;
  const many = product.variants.length > 1;

  const add = () =>
    addToCart({
      productId: product.id,
      name: product.name,
      variantLabel: variant.label,
      unitPrice: variant.price,
      cap: product.cap,
      form: product.form,
    });

  const button =
    "min-h-11 w-full items-center justify-center rounded-control bg-navy px-3 text-[0.9375rem] font-semibold text-white transition-colors hover:bg-navy-line";

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-white transition-colors hover:border-[#aab4c5]">
      <ProductPhoto
        src={variant.image ?? coverImage(product)}
        alt=""
        form={product.form}
        sizes="(min-width: 1280px) 290px, (min-width: 640px) 33vw, 50vw"
      />

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="flex items-center justify-between gap-2 text-[0.8125rem] text-ink-soft">
          <span className="truncate">{FORM_LABEL[product.form].one}, {FOCUS_META[product.focus[0]].short}</span>
          {rating && (
            <span className="flex shrink-0 items-center gap-1">
              <StarIcon width={13} height={13} className="text-gold" />
              <span className="font-semibold text-ink">{rating.average.toFixed(1)}</span>
              <span className="sr-only">average rating</span>
            </span>
          )}
        </p>
        <h3 className="mt-0.5 font-display text-base font-bold leading-snug sm:text-lg">
          {/* stretched link makes the whole card open the product */}
          <Link href={href} className="after:absolute after:inset-0">
            {product.name}
            <span className="sr-only">, {formatLabel(product)}</span>
          </Link>
        </h3>

        {many && (
          <div className="relative z-10 mt-3 hidden flex-wrap gap-1.5 sm:flex" role="group" aria-label={`${product.name} size`}>
            {product.variants.map((v) => (
              <button
                key={v.label}
                onClick={() => setVariant(v)}
                aria-pressed={v === variant}
                className={`min-h-8 rounded-md border px-2 text-[0.8125rem] font-medium ${
                  v === variant ? "border-navy bg-navy text-white" : "border-line bg-white hover:border-navy"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        )}
        {!many && <p className="mt-2 hidden text-sm text-ink-soft sm:block">{variant.label}</p>}

        <div className="mt-auto pt-3">
          <p className="text-lg font-bold">
            {many && <span className="text-sm font-normal text-ink-soft sm:hidden">From </span>}
            <span className="sm:hidden">{formatPrice(fromPrice(product))}</span>
            <span className="hidden sm:inline">{formatPrice(variant.price)}</span>
          </p>
          {/* Phones send multi-size products to the product page rather than cramming six sizes in here */}
          {many && (
            <Link href={href} aria-hidden tabIndex={-1} className={`${button} relative z-10 mt-2 flex sm:hidden`}>
              Choose size
            </Link>
          )}
          <button onClick={add} className={`${button} relative z-10 mt-2 ${many ? "hidden sm:flex" : "flex"}`}>
            Add to cart
            <span className="sr-only">: {product.name} {variant.label}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
