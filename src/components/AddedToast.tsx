"use client";

import { useEffect } from "react";
import { useStore } from "@/lib/store";
import { CheckIcon } from "./icons";

export default function AddedToast() {
  const { lastAdded, dismissAdded, openCart } = useStore();

  useEffect(() => {
    if (!lastAdded) return;
    const t = setTimeout(dismissAdded, 6000);
    return () => clearTimeout(t);
  }, [lastAdded, dismissAdded]);

  return (
    <div role="status" className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] flex justify-center p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
      {lastAdded && (
        <div
          key={lastAdded.at}
          className="on-navy pointer-events-auto w-full max-w-sm rounded-card bg-navy-deep p-3 text-white shadow-[0_18px_44px_-10px_rgb(13_24_45/0.6)]"
          style={{ animation: "pop-in 0.2s ease both" }}
        >
          <p className="flex items-center gap-2 px-1 font-medium">
            <CheckIcon width={18} height={18} className="shrink-0 text-gold" />
            {lastAdded.label} added to cart
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button onClick={() => openCart()} className="min-h-11 rounded-control border border-navy-line font-semibold hover:bg-navy">View cart</button>
            <button onClick={() => openCart("details")} className="min-h-11 rounded-control bg-gold font-semibold text-navy-deep hover:bg-gold-hover">Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
}
