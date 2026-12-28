"use client";

import { useState } from "react";
import Link from "next/link";
import { FORM_LABEL, PRODUCTS, minPurity, searchProducts } from "@/lib/products";
import { whatsappLink } from "@/lib/constants";
import { SearchIcon } from "./icons";

const COLS = "md:grid md:grid-cols-[1.5fr_0.5fr_1.1fr_1.3fr_0.7fr_14.5rem] md:items-center md:gap-4";

export default function CoaTable() {
  const [q, setQ] = useState("");
  const list = q.trim() ? searchProducts(q) : PRODUCTS;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <label className="relative w-full sm:w-96">
          <span className="sr-only">Search certificates</span>
          <SearchIcon className="absolute left-3.5 top-3.5 text-ink-soft" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or CAS number" className="input pl-11" />
        </label>
        <p className="text-ink-soft" aria-live="polite">{list.length} of {PRODUCTS.length} products</p>
      </div>

      <div className="mt-6 overflow-hidden rounded-card border border-line">
        <div aria-hidden className={`hidden bg-navy px-5 py-3 text-[0.9375rem] font-semibold text-white ${COLS}`}>
          <span>Product</span><span>Format</span><span>Sizes</span><span>CAS number</span><span>Purity</span><span>Certificate</span>
        </div>
        <ul className="divide-y divide-line">
          {list.map((p) => (
            <li key={p.id} className={`px-4 py-4 text-[0.9375rem] md:px-5 md:py-3 ${COLS}`}>
              <div className="flex items-start justify-between gap-3">
                <span className="font-semibold">
                  {p.name}
                  <span className="font-normal text-ink-soft md:hidden">, {p.form}</span>
                </span>
                <span className="shrink-0 font-semibold md:hidden">{minPurity(p)}</span>
              </div>
              <span className="hidden md:block">{FORM_LABEL[p.form].one}</span>
              <span className="mt-1 block text-ink-soft md:mt-0">{p.variants.map((v) => v.label).join(", ")}</span>
              <span className="block text-ink-soft [overflow-wrap:anywhere]">
                {p.molecular.cas ? <><span className="md:sr-only">CAS </span>{p.molecular.cas}</> : <span className="hidden md:inline">{p.summary.includes("blend") ? "Blend" : "Not listed"}</span>}
              </span>
              <span className="hidden font-semibold md:block">{minPurity(p)}</span>
              <div className="mt-3 grid grid-cols-2 gap-2 md:mt-0">
                <Link href={`/coa/${p.id}`} className="flex min-h-11 items-center justify-center rounded-control bg-navy px-3 text-sm font-semibold text-white hover:bg-navy-line">
                  View COA<span className="sr-only"> for {p.name} {p.form}</span>
                </Link>
                <a
                  href={whatsappLink(`Hi Khaleej Peptides! Please send me the batch COA for ${p.name} (${p.form}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center justify-center rounded-control border border-[#c3cad6] px-3 text-sm font-semibold hover:border-navy"
                >
                  Batch COA<span className="sr-only"> for {p.name} {p.form}, request on WhatsApp</span>
                </a>
              </div>
            </li>
          ))}
          {list.length === 0 && (
            <li className="px-5 py-12 text-center text-ink-soft">
              Nothing matches “{q.trim()}”.{" "}
              <button onClick={() => setQ("")} className="link">Clear search</button>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
