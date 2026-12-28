"use client";

import { useState } from "react";
import Link from "next/link";
import { coverImage, PRODUCTS } from "@/lib/products";
import { ProductPhoto } from "./ProductPhoto";
import SpecSheet, { specRows } from "./SpecSheet";
import { ArrowRight } from "./icons";

// Compounds with a specific measured purity rather than the 99% minimum.
const SHEETS = PRODUCTS.filter((p) => p.form === "pen" && !p.purity.includes("+"));
const ROWS = ["Purity (HPLC)", "Analysis method", "CAS number", "Molecular weight"];

export default function CoaSpotlight() {
  const [i, setI] = useState(0);
  const p = SHEETS[i];
  const go = (d: number) => setI((n) => (n + d + SHEETS.length) % SHEETS.length);
  const arrow = "flex h-11 w-11 items-center justify-center rounded-control border border-[#c3cad6] bg-white hover:border-navy";

  return (
    <div>
      <div className="overflow-hidden rounded-card border border-line bg-white">
        <ProductPhoto src={coverImage(p)} alt="" form={p.form} sizes="(min-width: 1024px) 480px, 100vw" className="aspect-[2/1] [&_img]:w-[78%] [&_img]:-rotate-6" />
        <div className="p-5 sm:p-6" aria-live="polite">
          <p className="text-ink-soft">Certificate of Analysis</p>
          <h3 className="font-display text-2xl font-bold">{p.name}</h3>
          <div className="mt-2">
            <SpecSheet rows={specRows(p).filter(([k]) => ROWS.includes(k))} />
          </div>
          <Link href={`/coa/${p.id}`} className="btn-ghost mt-3 w-full">Open this COA</Link>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-center gap-4">
        <button onClick={() => go(-1)} aria-label="Previous certificate" className={arrow}><ArrowRight className="rotate-180" /></button>
        <span className="text-ink-soft">{i + 1} of {SHEETS.length}</span>
        <button onClick={() => go(1)} aria-label="Next certificate" className={arrow}><ArrowRight /></button>
      </div>
    </div>
  );
}
