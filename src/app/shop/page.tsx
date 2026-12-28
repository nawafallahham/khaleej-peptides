import { Suspense } from "react";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { CatalogueFallback, ShopCatalogue } from "@/components/Catalogue";

export const metadata: Metadata = {
  title: "Shop Research Peptides | Khaleej Peptides",
  description: "Browse research peptide pens and vials by format and research area. Prices in AED, VAT included, with delivery across the UAE.",
};

export default function ShopPage() {
  return (
    <div className="shell pb-20">
      <Breadcrumbs trail={[]} here="Shop" />
      <h1 className="h-page mb-5 mt-1">Shop research peptides</h1>
      <Suspense fallback={<CatalogueFallback />}>
        <ShopCatalogue />
      </Suspense>
    </div>
  );
}
