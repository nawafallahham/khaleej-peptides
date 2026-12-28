import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import CoaTable from "@/components/CoaTable";

export const metadata: Metadata = {
  title: "Certificate of Analysis Library | Khaleej Peptides",
  description: "Certificate of Analysis (COA) specifications for every compound in the Khaleej Peptides catalogue.",
};

export default function CoaLibraryPage() {
  return (
    <div className="shell pb-20">
      <Breadcrumbs trail={[]} here="Lab results" />
      <h1 className="h-page mt-1">Lab results and COAs</h1>
      <p className="mb-7 mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
        Identity, purity and specification data for every product we sell. Need the certificate for the exact lot you
        received? Choose “Batch COA” and we will send it on WhatsApp.
      </p>
      <CoaTable />
    </div>
  );
}
