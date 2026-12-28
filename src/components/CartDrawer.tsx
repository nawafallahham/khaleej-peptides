"use client";

import { useState } from "react";
import Link from "next/link";
import { useStore, buildWhatsAppOrder, type CartView } from "@/lib/store";
import { coverImage, getProduct } from "@/lib/products";
import {
  EMPTY_DETAILS,
  validateCheckout,
  type CheckoutDetails,
  type CheckoutErrors,
} from "@/lib/checkout";
import { CloseIcon, WhatsAppIcon } from "./icons";
import Modal from "./Modal";
import { ProductPhoto } from "./ProductPhoto";
import CartExtras from "./CartExtras";
import QtyStepper from "./QtyStepper";
import CheckoutForm from "./CheckoutForm";

const DETAILS_KEY = "kp_checkout_details";

export default function CartDrawer() {
  const { cartView } = useStore();
  // Mounted only while open, so it always starts from the requested step.
  return cartView ? <Drawer view={cartView} /> : null;
}

function readSavedDetails(): CheckoutDetails {
  try {
    const saved = localStorage.getItem(DETAILS_KEY);
    return saved ? { ...EMPTY_DETAILS, ...JSON.parse(saved) } : EMPTY_DETAILS;
  } catch {
    return EMPTY_DETAILS;
  }
}

function Drawer({ view }: { view: CartView }) {
  const { openCart, closeCart, cart, cartCount, fmt, subtotal, setQty, removeFromCart } = useStore();
  // Previously entered details are restored so a repeat order isn't retyped.
  const [details, setDetails] = useState<CheckoutDetails>(readSavedDetails);
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [sent, setSent] = useState<string | null>(null);
  const empty = cart.length === 0;
  const step = empty ? "cart" : view;

  function patchDetails(patch: Partial<CheckoutDetails>) {
    setDetails((d) => ({ ...d, ...patch }));
    // Clear a field's error as soon as the customer edits it.
    setErrors((e) => {
      const next = { ...e };
      for (const k of Object.keys(patch)) delete next[k as keyof CheckoutErrors];
      return next;
    });
  }

  function orderNow() {
    const found = validateCheckout(details);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      // Take the customer to the first thing that needs fixing.
      const first = (["name", "emirate", "address", "payment"] as const).find((k) => found[k]);
      document.getElementById(`co-${first}`)?.focus();
      return;
    }

    try {
      localStorage.setItem(DETAILS_KEY, JSON.stringify(details));
    } catch {}

    // A real, unique reference for this order. We generate it, send it in the
    // WhatsApp message (so it can be reconciled), and use it as the Google Ads
    // transaction_id so repeat clicks of the same order de-dupe.
    const signature = cart
      .map((l) => `${l.productId}:${l.variantLabel}:${l.qty}`)
      .join("|");

    let fired: Record<string, string> = {};
    try {
      fired = JSON.parse(sessionStorage.getItem("kp_conv_fired") || "{}");
    } catch {}

    const alreadyFired = Boolean(fired[signature]);
    const orderRef =
      fired[signature] ??
      `KP-${
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
      }`;

    // "WhatsApp Cart Order" (Purchase) conversion — fire exactly once per order.
    // This is a click handler, so refresh / back-button never re-fire it; the
    // sessionStorage guard prevents a repeat click of the same cart counting twice.
    if (!alreadyFired) {
      try {
        const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
        if (typeof gtag === "function") {
          gtag("event", "conversion", {
            send_to: "AW-18299175469/1NwMCN6jn88cEK2E3ZVE",
            value: subtotal ?? 0,
            currency: "AED",
            transaction_id: orderRef,
          });
        }
        fired[signature] = orderRef;
        sessionStorage.setItem("kp_conv_fired", JSON.stringify(fired));
      } catch (e) {
        console.error("WhatsApp conversion tracking error", e);
      }
    }

    const url = buildWhatsAppOrder(cart, orderRef, details);
    setSent(url);
    // Some in-app browsers block new tabs; fall back to this one so the order is never lost.
    const tab = window.open(url, "_blank");
    if (tab) tab.opener = null;
    else window.location.href = url;
  }

  return (
    <Modal
      label={step === "cart" ? "Your cart" : "Delivery details"}
      onClose={closeCart}
      className="m-0 ml-auto h-dvh w-full max-w-md bg-white sm:shadow-2xl"
    >
      <div className="flex h-full flex-col">
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line pl-5 pr-2">
          <h2 className="font-display text-xl font-bold">
            {step === "cart" ? "Your cart" : "Delivery details"}
            {step === "cart" && !empty && <span className="font-normal text-ink-soft"> ({cartCount})</span>}
          </h2>
          <button onClick={closeCart} className="flex h-11 w-11 items-center justify-center rounded-control hover:bg-wash" aria-label="Close cart">
            <CloseIcon />
          </button>
        </div>

        {empty ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <p className="font-display text-xl font-bold">Your cart is empty</p>
            <p className="mt-2 max-w-xs text-ink-soft">Add a pen or vial and it will show up here, ready to send to us on WhatsApp.</p>
            <Link href="/shop" onClick={closeCart} className="btn-primary mt-6">Browse products</Link>
          </div>
        ) : step === "details" ? (
          <form
            id="checkout"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              orderNow();
            }}
            className="flex-1 overflow-y-auto p-5"
          >
            <CheckoutForm details={details} errors={errors} onChange={patchDetails} />
          </form>
        ) : (
          <ul className="flex-1 divide-y divide-line overflow-y-auto px-5">
            {cart.map((l) => {
              const product = getProduct(l.productId);
              const photo = product?.variants.find((v) => v.label === l.variantLabel)?.image ?? (product && coverImage(product));
              return (
                <li key={`${l.productId}-${l.variantLabel}`} className="flex gap-4 py-4">
                  <ProductPhoto src={photo} alt="" form={l.form} sizes="96px" className="h-24 w-24 shrink-0 rounded-control" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <Link href={`/shop/${l.productId}`} onClick={closeCart} className="font-semibold leading-snug hover:underline">{l.name}</Link>
                      <span className="shrink-0 font-semibold">{fmt(l.unitPrice * l.qty)}</span>
                    </div>
                    <p className="text-sm text-ink-soft">{l.variantLabel} {l.form}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <QtyStepper qty={l.qty} label={`${l.name} ${l.variantLabel}`} onChange={(q) => setQty(l.productId, l.variantLabel, q)} min={0} />
                      <button
                        onClick={() => removeFromCart(l.productId, l.variantLabel)}
                        className="min-h-10 px-2 text-sm font-medium text-ink-soft underline underline-offset-4 hover:text-ink"
                      >
                        Remove<span className="sr-only"> {l.name} {l.variantLabel}</span>
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
            <CartExtras />
          </ul>
        )}

        {!empty && (
          <div className="shrink-0 border-t border-line p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
            <div className="flex items-baseline justify-between">
              <span className="font-semibold">Subtotal</span>
              <span className="price text-3xl">{fmt(subtotal)}</span>
            </div>
            <p className="mt-1 text-sm text-ink-soft">Prices include VAT. We confirm delivery with you on WhatsApp.</p>
            {step === "cart" ? (
              <button onClick={() => openCart("details")} className="btn-primary mt-4 w-full">Continue to delivery details</button>
            ) : (
              <>
                <button type="submit" form="checkout" className="btn-whatsapp mt-4 w-full">
                  <WhatsAppIcon width={20} height={20} />
                  Send order on WhatsApp
                </button>
                {sent && (
                  <p role="status" className="mt-3 text-sm">
                    Press send in WhatsApp to finish. Didn’t open?{" "}
                    <a className="link" href={sent} target="_blank" rel="noopener noreferrer">Open WhatsApp</a>
                  </p>
                )}
                <button onClick={() => openCart("cart")} className="mt-1 min-h-11 w-full font-medium text-ink-soft hover:text-ink">Back to cart</button>
              </>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
}
