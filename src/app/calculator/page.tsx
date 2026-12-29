import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { HAS_VIALS } from "@/lib/products";
import Breadcrumbs from "@/components/Breadcrumbs";
import Calculator from "@/components/Calculator";

export const metadata: Metadata = {
  title: "Concentration Calculator | Khaleej Peptides",
  description: "Work out the concentration of a reconstituted research vial and the volume needed for each laboratory sample.",
};

export default function CalculatorPage() {
  // Pens come pre-filled, so there is nothing to work out until vials are back.
  if (!HAS_VIALS) redirect("/shop");

  return (
    <div className="shell max-w-5xl pb-20">
      <Breadcrumbs trail={[]} here="Calculator" />
      <h1 className="h-page mt-1">Concentration calculator</h1>
      <p className="mb-8 mt-4 max-w-xl text-lg text-ink-soft">Enter what is in the vial and how much solvent you add to get the concentration of your stock solution.</p>
      <Calculator />
      <p className="mt-6 max-w-2xl text-ink-soft">
        For in vitro laboratory work only. This is a dilution tool, not dosing guidance: our products are not for human
        or animal use. Pens come pre-filled and do not need this step. <Link href="/shop?format=vial" className="link">Shop vials</Link>
      </p>
    </div>
  );
}
