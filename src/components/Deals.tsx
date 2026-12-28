"use client";

import Link from "next/link";
import { PRODUCTS, bestValue, formatPerMg, formatPrice } from "@/lib/products";
import { useStore } from "@/lib/store";
import { ProductPhoto } from "./ProductPhoto";

// Worked out from the live price list, so these claims can never go stale.
const DEALS = PRODUCTS.flatMap((p) => {
  const best = bestValue(p);
  return best?.variant.image ? [{ product: p, ...best }] : [];
})
  .sort((a, b) => Number(!!b.product.featured) - Number(!!a.product.featured) || b.saving - a.saving)
  .slice(0, 4);

export default function Deals() {
  const { addToCart } = useStore();
  return (
    <section id="deals" className="on-navy scroll-mt-20 bg-navy-deep text-white">
      <div className="shell py-14 sm:py-20">
        <h2 className="h-section text-gold sm:text-5xl">Go bigger, pay less per mg</h2>
        <p className="mt-3 max-w-xl text-lg text-[#c5cddd]">Same compound, same purity. The larger sizes work out far cheaper.</p>
        <ul className="no-scrollbar -mx-4 mt-8 flex snap-x gap-3 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:px-0 lg:grid-cols-4">
          {DEALS.map(({ product: p, variant: v, saving }) => (
            <li key={p.id} className="relative flex w-[72vw] max-w-72 shrink-0 snap-center flex-col overflow-hidden rounded-card bg-white text-ink sm:w-auto sm:max-w-none">
              <span className="absolute left-0 top-4 z-10 rounded-r-lg bg-gold px-3 py-1.5 font-display text-lg font-black leading-none text-navy-deep">
                Save {saving}%<span className="block text-xs font-bold tracking-normal">per mg</span>
              </span>
              <ProductPhoto src={v.image} alt="" form={p.form} sizes="(min-width: 1024px) 300px, 72vw" className="aspect-square" />
              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-display text-lg font-extrabold leading-tight">
                  <Link href={`/shop/${p.id}`} className="hover:underline">{p.name} {v.label}</Link>
                </h3>
                <div className="mt-auto pt-3">
                  <p className="price text-3xl">{formatPrice(v.price)}</p>
                  <p className="mt-1 text-sm text-ink-soft">
                    <strong className="text-ink">{formatPerMg(v)}</strong>, against {formatPerMg(p.variants[0]).replace(" per mg", "")} at {p.variants[0].label}
                  </p>
                  <button
                    onClick={() => addToCart({ productId: p.id, name: p.name, variantLabel: v.label, unitPrice: v.price, cap: p.cap, form: p.form })}
                    className="btn-primary mt-4 w-full"
                  >
                    Add to cart<span className="sr-only">: {p.name} {v.label}</span>
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
