"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FOCUS_META,
  FORM_LABEL,
  bestValue,
  coverImage,
  cutout,
  formatPerMg,
  formatPrice,
  minPurity,
  otherFormat,
  type Product,
} from "@/lib/products";
import { ratingForProduct } from "@/lib/reviews";
import { useStore } from "@/lib/store";
import Accordion from "./Accordion";
import Breadcrumbs from "./Breadcrumbs";
import { ProductPhoto } from "./ProductPhoto";
import QtyStepper from "./QtyStepper";
import SpecSheet, { STORAGE, specRows } from "./SpecSheet";
import { CardIcon, ShieldIcon, SnowIcon, StarIcon, TruckIcon, WhatsAppIcon } from "./icons";

export default function ProductDetail({ product }: { product: Product }) {
  const { addToCart, openCart } = useStore();
  const [variant, setVariant] = useState(product.variants[0]);
  const [qty, setQty] = useState(1);
  const [barShown, setBarShown] = useState(false);
  const buyRef = useRef<HTMLDivElement>(null);

  const area = FOCUS_META[product.focus[0]];
  const rating = ratingForProduct(product.id);
  const sibling = otherFormat(product);
  const best = bestValue(product);
  const [inBox, setInBox] = useState(false);
  const shot = variant.image ?? coverImage(product);
  const total = formatPrice(variant.price * qty);
  const cover = product.variants.find((v) => v.image);

  // The phone buy bar shows once the main button has scrolled away above. The huge
  // bottom margin counts "still below the fold" as visible, so fast jumps register.
  useEffect(() => {
    const el = buyRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setBarShown(!e.isIntersecting), {
      rootMargin: "0px 0px 100000px 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function add() {
    addToCart(
      {
        productId: product.id,
        name: product.name,
        variantLabel: variant.label,
        unitPrice: variant.price,
        cap: product.cap,
        form: product.form,
      },
      qty
    );
  }

  function orderNow() {
    add();
    openCart("details");
  }

  return (
    <div className="shell">
      <Breadcrumbs trail={[["/shop", "Shop"], [`/shop?area=${product.focus[0]}`, area.title]]} here={product.name} />

      <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[1.12fr_1fr]">
        <div className="min-w-0">
          {inBox && shot ? (
            <span className="flex aspect-square items-center overflow-hidden rounded-card bg-[#e3ddda] sm:aspect-[5/4]">
              <Image
                src={shot}
                alt={`${product.name} ${product.form} with its box`}
                width={762}
                height={product.form === "vial" ? 762 : 335}
                sizes="(min-width: 1024px) 52vw, 100vw"
                className={product.form === "vial" ? "h-full w-full object-cover" : "h-auto w-full"}
              />
            </span>
          ) : (
            <ProductPhoto
              src={shot}
              alt={`${product.name} ${variant.image ? variant.label : cover?.label ?? ""} ${product.form}`}
              form={product.form}
              sizes="(min-width: 1024px) 52vw, 100vw"
              preload
              className="aspect-square rounded-card sm:aspect-[5/4] [&_img]:max-h-none sm:[&_img[src*=cut]]:max-w-[92%]"
            />
          )}
          {!variant.image && cover && (
            <p className="mt-2 text-sm text-ink-soft">Photo shows the {cover.label} {product.form}.</p>
          )}
          {shot && shot !== cutout(shot) && <div className="mt-3 flex gap-2">
            {[false, true].map((box) => (
              <button
                key={String(box)}
                onClick={() => setInBox(box)}
                aria-pressed={inBox === box}
                aria-label={box ? "Show with box" : "Show product"}
                className={`h-20 w-20 overflow-hidden rounded-control border-2 ${inBox === box ? "border-navy" : "border-line hover:border-[#aab4c5]"}`}
              >
                {box && shot ? (
                  <Image src={shot} alt="" width={160} height={160} className="h-full w-full object-cover" />
                ) : (
                  <ProductPhoto src={shot} alt="" form={product.form} sizes="96px" className="h-full w-full" />
                )}
              </button>
            ))}
          </div>}
        </div>

        {/* Buy box */}
        <div className="lg:row-span-2">
          <div className="lg:sticky lg:top-24">
            <p className="text-ink-soft">{area.title}</p>
            <h1 className="h-page mt-1">{product.name}</h1>
            {product.subtitle && <p className="mt-2 text-lg text-ink-soft">{product.subtitle}</p>}

            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
              <span className="flex items-center gap-1.5">
                <ShieldIcon width={18} height={18} className="text-gold-ink" />
                <strong>{minPurity(product)}</strong> purity
              </span>
              <Link href={`/coa/${product.id}`} className="link">View COA</Link>
              {rating && (
                <a href="#reviews" className="flex items-center gap-1.5 hover:underline">
                  <StarIcon width={16} height={16} className="text-gold" />
                  {rating.average.toFixed(1)} from {rating.count} {rating.count === 1 ? "review" : "reviews"}
                </a>
              )}
            </div>

            <p className="price mt-5 text-[2.75rem] leading-none" aria-live="polite">{formatPrice(variant.price)}</p>
            <p className="mt-2 text-ink-soft">VAT included, {formatPerMg(variant)}</p>

            <div className="mt-6 space-y-5">
              {sibling && (
                <Option label="Format">
                  <span aria-current="true" className="flex min-h-12 items-center rounded-control border-2 border-navy bg-gold-wash px-5 font-bold">
                    {FORM_LABEL[product.form].one}
                  </span>
                  <Link href={`/shop/${sibling.id}`} className="flex min-h-12 items-center rounded-control border-2 border-line px-5 font-bold hover:border-[#aab4c5]">
                    {FORM_LABEL[sibling.form].one}
                  </Link>
                </Option>
              )}

              <Option label="Size" grid>
                {product.variants.map((v) => (
                  <button
                    key={v.label}
                    onClick={() => setVariant(v)}
                    aria-pressed={v === variant}
                    className={`relative min-h-16 rounded-control border-2 px-3 sm:px-4 py-2 text-left ${v === variant ? "border-navy bg-gold-wash" : "border-line hover:border-[#aab4c5]"}`}
                  >
                    {best?.variant === v && (
                      <span className="absolute -top-3 right-2 rounded-md bg-[#0d6b3d] px-2 py-0.5 text-xs font-bold text-white">Best value</span>
                    )}
                    <span className="block font-bold">{v.label}</span>
                    <span className="block text-sm text-ink-soft">{formatPrice(v.price)}</span>
                  </button>
                ))}
              </Option>

              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="mb-2 font-semibold">Quantity</p>
                  <QtyStepper qty={qty} onChange={setQty} label={product.name} large />
                </div>
                <p className="text-right">
                  <span className="block text-sm text-ink-soft">Your total</span>
                  <span className="price text-2xl">{total}</span>
                </p>
              </div>
            </div>

            <div ref={buyRef} className="mt-5 grid gap-2.5">
              <button onClick={add} className="btn-primary min-h-14 text-lg">Add to cart</button>
              <button onClick={orderNow} className="btn-ghost min-h-14">
                <WhatsAppIcon width={20} height={20} className="text-[#0f7a41]" />
                Order now on WhatsApp
              </button>
            </div>

            <ul className="mt-6 space-y-3 border-t border-line pt-5 text-[0.9375rem]">
              <Assurance icon={<TruckIcon />}>Dispatched within 24 hours across the UAE</Assurance>
              <Assurance icon={<SnowIcon />}>Packed sealed and cold</Assurance>
              <Assurance icon={<CardIcon />}>Pay by card on delivery, or by secure link before dispatch</Assurance>
            </ul>
          </div>
        </div>

        {/* Reference detail */}
        <div className="min-w-0">
          <section className="surface-card px-5 py-4 sm:px-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-xl font-bold">Certificate of Analysis</h2>
              <Link href={`/coa/${product.id}`} className="link shrink-0">Open COA</Link>
            </div>
            <div className="mt-2 text-[0.9375rem]">
              <SpecSheet rows={specRows(product).filter(([k]) => k !== "Sizes" && k !== "Analysis method")} />
            </div>
          </section>

          <div className="mt-6 border-t border-line">
            <Accordion title="About this product" open>
              <p>{product.mechanism}</p>
              <p className="mt-3">Class: {product.summary}.</p>
            </Accordion>
            <Accordion title="Format and storage">
              <p>
                {product.form === "vial"
                  ? "Supplied as lyophilised powder in a single sealed vial, for reconstitution in the lab."
                  : "Supplied as a pre-filled pen, so there is no reconstitution step."}{" "}
                Store at {STORAGE}.
              </p>
              {product.form === "vial" && (
                <p className="mt-3">
                  Use the <Link href="/calculator" className="link">concentration calculator</Link> to work out your solution.
                </p>
              )}
            </Accordion>
            <Accordion title="Research use only">
              <p>
                This product is intended for laboratory research use only. It is not a drug, food or cosmetic, and is not
                for human or animal use, or for the diagnosis, treatment, cure or prevention of any disease. By
                purchasing, you confirm you are a qualified researcher or institution acquiring it for lawful research.
              </p>
            </Accordion>
          </div>
        </div>
      </div>

      <div
        data-buybar={barShown ? "shown" : "hidden"}
        inert={!barShown}
        className={`fixed inset-x-0 bottom-0 z-40 flex items-center gap-4 border-t border-line bg-white px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 transition-transform duration-200 lg:hidden ${
          barShown ? "" : "translate-y-full"
        }`}
      >
        <p className="min-w-0 flex-1 leading-tight">
          <span className="block truncate text-sm text-ink-soft">{product.name}, {variant.label}</span>
          <span className="price text-xl">{total}</span>
        </p>
        <button onClick={add} className="btn-primary shrink-0 px-8">Add to cart</button>
      </div>
    </div>
  );
}

function Option({ label, grid, children }: { label: string; grid?: boolean; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={label}>
      <p className="mb-2 font-semibold">{label}</p>
      <div className={grid ? "grid grid-cols-3 gap-x-2 gap-y-3.5" : "flex flex-wrap gap-2"}>{children}</div>
    </div>
  );
}

function Assurance({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-3">
      <span className="text-gold-ink">{icon}</span>
      {children}
    </li>
  );
}
