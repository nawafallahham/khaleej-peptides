"use client";

import React, {
  createContext,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { formatPrice, getProduct } from "./products";
import { whatsappLink } from "./constants";
import type { CheckoutDetails } from "./checkout";

export interface CartLine {
  productId: string;
  name: string;
  variantLabel: string;
  unitPrice: number; // AED
  qty: number;
  cap: string;
  form: string;
}

export type CartView = "cart" | "details";

interface StoreState {
  fmt: (aed: number) => string;

  cart: CartLine[];
  addToCart: (line: Omit<CartLine, "qty">, qty?: number) => void;
  removeFromCart: (productId: string, variantLabel: string) => void;
  setQty: (productId: string, variantLabel: string, qty: number) => void;
  clearCart: () => void;
  cartCount: number;
  subtotal: number; // AED

  /** which step of the cart drawer is showing; null when closed */
  cartView: CartView | null;
  openCart: (view?: CartView) => void;
  closeCart: () => void;

  /** last thing added, shown briefly in the confirmation toast */
  lastAdded: { label: string; at: number } | null;
  dismissAdded: () => void;

  verified: boolean;
  verify: () => void;
}

const StoreContext = createContext<StoreState | null>(null);

const CART_KEY = "peptiva_cart_v1";
const AGE_KEY = "peptiva_verified_v1";

const MAX_QTY = 99;
const EMPTY_CART: CartLine[] = [];

// The cart and age acknowledgement live in localStorage and are read through
// useSyncExternalStore, so server markup and hydration always agree and a
// second open tab stays in step.
const listeners = new Set<() => void>();
let cartCache: CartLine[] | null = null;
let verifiedCache: boolean | null = null;

function emit() {
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  function onStorage(e: StorageEvent) {
    if (e.key === CART_KEY || e.key === AGE_KEY || e.key === null) {
      cartCache = null;
      verifiedCache = null;
      listener();
    }
  }
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/**
 * Re-check a saved cart against the live catalogue: drops anything no longer
 * sold and refreshes prices, so an old cart can never order at an old price.
 */
function reconcile(saved: unknown): CartLine[] {
  if (!Array.isArray(saved)) return EMPTY_CART;
  return saved.flatMap((l): CartLine[] => {
    const product = getProduct(l?.productId);
    const variant = product?.variants.find((v) => v.label === l?.variantLabel);
    const qty = Math.min(MAX_QTY, Math.floor(Number(l?.qty)));
    if (!product || !variant || !(qty > 0)) return [];
    return [
      {
        productId: product.id,
        name: product.name,
        variantLabel: variant.label,
        unitPrice: variant.price,
        qty,
        cap: product.cap,
        form: product.form,
      },
    ];
  });
}

function readCart(): CartLine[] {
  if (cartCache === null) {
    try {
      cartCache = reconcile(JSON.parse(localStorage.getItem(CART_KEY) ?? "[]"));
    } catch {
      cartCache = EMPTY_CART;
    }
  }
  return cartCache;
}

function writeCart(next: CartLine[]) {
  cartCache = next;
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(next));
  } catch {}
  emit();
}

function readVerified(): boolean {
  if (verifiedCache === null) {
    try {
      verifiedCache = localStorage.getItem(AGE_KEY) === "1";
    } catch {
      verifiedCache = false;
    }
  }
  return verifiedCache;
}

const sameLine = (l: CartLine, productId: string, variantLabel: string) =>
  l.productId === productId && l.variantLabel === variantLabel;

function removeFromCart(productId: string, variantLabel: string) {
  writeCart(readCart().filter((l) => !sameLine(l, productId, variantLabel)));
}

function setQty(productId: string, variantLabel: string, qty: number) {
  const next = Math.min(MAX_QTY, qty);
  if (next <= 0) return removeFromCart(productId, variantLabel);
  writeCart(readCart().map((l) => (sameLine(l, productId, variantLabel) ? { ...l, qty: next } : l)));
}

function clearCart() {
  writeCart(EMPTY_CART);
}

function verify() {
  verifiedCache = true;
  try {
    localStorage.setItem(AGE_KEY, "1");
  } catch {}
  emit();
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const cart = useSyncExternalStore(subscribe, readCart, () => EMPTY_CART);
  // Treated as verified on the server so the gate never flashes for returning visitors.
  const verified = useSyncExternalStore(subscribe, readVerified, () => true);
  const [cartView, setCartView] = useState<CartView | null>(null);
  const [lastAdded, setLastAdded] = useState<StoreState["lastAdded"]>(null);

  const value = useMemo<StoreState>(
    () => ({
      fmt: formatPrice,
      cart,
      addToCart(line, qty = 1) {
        const current = readCart();
        const existing = current.find((l) => sameLine(l, line.productId, line.variantLabel));
        if (existing) setQty(line.productId, line.variantLabel, existing.qty + qty);
        else writeCart([...current, { ...line, qty }]);
        setLastAdded({ label: `${line.name} ${line.variantLabel}`, at: Date.now() });
      },
      removeFromCart,
      setQty,
      clearCart,
      cartCount: cart.reduce((n, l) => n + l.qty, 0),
      subtotal: cart.reduce((s, l) => s + l.unitPrice * l.qty, 0),
      cartView,
      openCart(view = "cart") {
        setLastAdded(null);
        setCartView(view);
      },
      closeCart: () => setCartView(null),
      lastAdded,
      dismissAdded: () => setLastAdded(null),
      verified,
      verify,
    }),
    [cart, cartView, lastAdded, verified]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}

/** Build a WhatsApp order link from cart lines and the customer's details */
export function buildWhatsAppOrder(
  cart: CartLine[],
  orderRef?: string,
  details?: CheckoutDetails
): string {
  const subtotal = cart.reduce((s, l) => s + l.unitPrice * l.qty, 0);
  const lines: string[] = [
    "Hi Khaleej Peptides! I'd like to place the following order:",
    "",
    ...cart.map(
      (l, i) =>
        `${i + 1}. ${l.name} — ${l.variantLabel} ×${l.qty}  →  ${formatPrice(l.unitPrice * l.qty)}`
    ),
    "",
    `Total: ${formatPrice(subtotal)}`,
    ...(details
      ? [
          "",
          "— Delivery details —",
          `Name: ${details.name.trim()}`,
          `Emirate: ${details.emirate}`,
          `Address: ${details.address.trim().replace(/\s*\n\s*/g, ", ")}`,
          `Payment: ${details.payment}`,
        ]
      : []),
    ...(orderRef ? ["", `Order Ref: ${orderRef}`] : []),
    "",
    "Please confirm availability and next steps. Thank you!",
  ];
  return whatsappLink(lines.join("\n"));
}
