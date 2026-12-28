"use client";

import Link from "next/link";
import { useState } from "react";
import { FORM_LABEL, bestValue, coverImage, formatLabel, formatPerMg, formatPrice, fromPrice, minPurity, type Product } from "@/lib/products";
import { ratingForProduct } from "@/lib/reviews";
import { useStore } from "@/lib/store";
import { ProductPhoto } from "./ProductPhoto";
import { StarIcon } from "./icons";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useStore();
  const [variant, setVariant] = useState(product.variants[0]);
  const rating = ratingForProduct(product.id);
  const best = bestValue(product);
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
    "relative z-10 mt-3 min-h-11 w-full items-center justify-center rounded-control bg-gold px-3 font-bold text-navy-deep transition-colors hover:bg-gold-hover";

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card bg-white ring-1 ring-line transition-shadow hover:shadow-[0_18px_40px_-18px_rgb(11_23_48/0.4)]">
      <div className="relative overflow-hidden">
        <ProductPhoto
          src={variant.image ?? coverImage(product)}
          alt=""
          form={product.form}
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 40vw, 56vw"
          className="aspect-square transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute left-2.5 top-2.5 flex flex-col items-start gap-1.5 text-[0.75rem] font-bold sm:text-[0.8125rem]">
          {product.featured && <span className="rounded-md bg-navy px-2 py-1 text-white">Best seller</span>}
          {best && <span className="hidden rounded-md bg-[#d9f2e3] sm:block px-2 py-1 text-[#0d5a34]">Save up to {best.saving}% per mg</span>}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <h3 className="font-display text-[0.9375rem] font-extrabold leading-tight sm:text-lg">
          {/* stretched link makes the whole card open the product */}
          <Link href={href} className="after:absolute after:inset-0">
            {product.name}
            <span className="sr-only">, {formatLabel(product)}</span>
          </Link>
        </h3>
        <p className="mt-1.5 flex flex-wrap items-center gap-x-2 text-sm text-ink-soft">
          {FORM_LABEL[product.form].one}, {minPurity(product)}
          {rating && (
            <span className="flex items-center gap-1 font-bold text-ink">
              <StarIcon width={14} height={14} className="text-gold" />
              {rating.average.toFixed(1)}
              <span className="sr-only">average rating</span>
            </span>
          )}
        </p>

        {many && (
          <div className="relative z-10 mt-3 hidden flex-wrap gap-1.5 sm:flex" role="group" aria-label={`${product.name} size`}>
            {product.variants.map((v) => (
              <button
                key={v.label}
                onClick={() => setVariant(v)}
                aria-pressed={v === variant}
                className={`min-h-8 rounded-md px-2 text-[0.8125rem] font-semibold ${v === variant ? "bg-navy text-white" : "bg-wash hover:bg-line"}`}
              >
                {v.label}
              </button>
            ))}
          </div>
        )}
        {!many && <p className="mt-3 hidden min-h-8 items-center text-sm font-semibold sm:flex">{variant.label}</p>}

        <div className="mt-auto pt-3">
          <p className="price whitespace-nowrap text-lg sm:text-2xl">
            {many && <span className="text-xs font-medium tracking-normal text-ink-soft sm:hidden">From </span>}
            <span className="sm:hidden">{formatPrice(fromPrice(product))}</span>
            <span className="hidden sm:inline">{formatPrice(variant.price)}</span>
          </p>
          {many && <p className="hidden text-sm text-ink-soft sm:block">{formatPerMg(variant)}</p>}
          {best && <p className="text-[0.8125rem] font-bold text-[#0d5a34] sm:hidden">Save up to {best.saving}% per mg</p>}
          {/* Phones send multi-size products to the product page rather than cramming six sizes in here */}
          {many && (
            <Link href={href} aria-hidden tabIndex={-1} className={`${button} flex sm:hidden`}>Choose size</Link>
          )}
          <button onClick={add} className={`${button} ${many ? "hidden sm:flex" : "flex"}`}>
            Add to cart<span className="sr-only">: {product.name} {variant.label}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
