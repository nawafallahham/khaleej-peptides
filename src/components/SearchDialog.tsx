"use client";

import { useState } from "react";
import Link from "next/link";
import { coverImage, formatLabel, formatPrice, fromPrice, searchProducts, PRODUCTS } from "@/lib/products";
import { whatsappLink } from "@/lib/constants";
import Modal from "./Modal";
import { ProductPhoto } from "./ProductPhoto";
import { CloseIcon, SearchIcon } from "./icons";

export default function SearchDialog({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const typed = q.trim();
  const results = typed ? searchProducts(typed) : PRODUCTS.filter((p) => p.featured);

  return (
    <Modal
      label="Search products"
      onClose={onClose}
      className="m-0 h-dvh w-full bg-white sm:mx-auto sm:mt-20 sm:h-auto sm:max-h-[75dvh] sm:max-w-xl sm:rounded-card"
    >
      <div className="flex h-full max-h-[inherit] flex-col">
        <div className="flex items-center gap-3 border-b border-line pl-4 pr-2">
          <SearchIcon className="shrink-0 text-ink-soft" />
          <input
            autoFocus
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search products"
            placeholder="Name, blend or CAS number"
            className="h-16 w-full min-w-0 bg-transparent text-base outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          <button onClick={onClose} aria-label="Close search" className="flex h-11 w-11 shrink-0 items-center justify-center text-ink-soft hover:text-ink">
            <CloseIcon />
          </button>
        </div>

        <div className="overflow-y-auto p-2" aria-live="polite">
          {results.length > 0 ? (
            <>
              <p className="px-3 pb-1 pt-2 text-sm text-ink-soft">
                {typed ? `${results.length} ${results.length === 1 ? "match" : "matches"}` : "Popular right now"}
              </p>
              <ul>
                {results.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/shop/${p.id}`}
                      onClick={onClose}
                      className="flex items-center gap-4 rounded-control p-3 hover:bg-wash"
                    >
                      <ProductPhoto src={coverImage(p)} alt="" form={p.form} sizes="80px" className="h-16 w-16 shrink-0 rounded-md" />
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold">{p.name}</span>
                        <span className="block text-sm text-ink-soft">{formatLabel(p)}</span>
                      </span>
                      <span className="shrink-0 text-sm font-semibold">{formatPrice(fromPrice(p))}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="px-3 py-8 text-ink-soft">
              Nothing matches “{typed}”. Check the spelling, or{" "}
              <a className="link" href={whatsappLink(`Hi Khaleej Peptides! Do you stock ${typed}?`)} target="_blank" rel="noopener noreferrer">
                ask us on WhatsApp
              </a>
              .
            </p>
          )}
        </div>
      </div>
    </Modal>
  );
}
