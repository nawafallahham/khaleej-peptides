"use client";

import { PRODUCTS, coverImage, formatPrice } from "@/lib/products";
import { useStore } from "@/lib/store";
import { ProductPhoto } from "./ProductPhoto";

/** Best sellers that aren't in the cart yet, addable in one tap. */
export default function CartExtras() {
  const { cart, addToCart } = useStore();
  const picks = PRODUCTS.filter((p) => p.featured && !cart.some((l) => l.productId === p.id)).slice(0, 2);
  if (!picks.length) return null;

  return (
    <li className="py-5">
      <p className="mb-3 font-bold">Best sellers you might need</p>
      <ul className="space-y-2">
        {picks.map((p) => {
          const v = p.variants[0];
          return (
            <li key={p.id} className="flex items-center gap-3 rounded-control bg-wash p-2">
              <ProductPhoto src={coverImage(p)} alt="" form={p.form} sizes="64px" className="h-14 w-14 shrink-0 rounded-md" />
              <span className="min-w-0 flex-1 leading-snug">
                <span className="block truncate font-semibold">{p.name}</span>
                <span className="text-sm text-ink-soft">{v.label}, {formatPrice(v.price)}</span>
              </span>
              <button
                onClick={() => addToCart({ productId: p.id, name: p.name, variantLabel: v.label, unitPrice: v.price, cap: p.cap, form: p.form })}
                className="min-h-11 rounded-control bg-navy px-4 font-bold text-white hover:bg-navy-line"
              >
                Add<span className="sr-only"> {p.name} {v.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </li>
  );
}
