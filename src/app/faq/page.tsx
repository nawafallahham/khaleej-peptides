import type { Metadata } from "next";
import { FAQ } from "@/lib/faq";
import { whatsappLink } from "@/lib/constants";
import Accordion from "@/components/Accordion";
import Breadcrumbs from "@/components/Breadcrumbs";
import { WhatsAppIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "FAQ | Khaleej Peptides",
  description: "Answers on ordering by WhatsApp, payment, UAE delivery, certificates, storage and returns.",
};

export default function FaqPage() {
  return (
    <div className="shell pb-20">
      <Breadcrumbs trail={[]} here="FAQ" />
      <h1 className="h-page mt-1">Frequently asked questions</h1>
      <div className="mt-8 max-w-3xl border-t border-line">
        {FAQ.map((f, i) => <Accordion key={f.q} title={f.q} open={i === 0}>{f.a}</Accordion>)}
      </div>
      <p className="mb-4 mt-10 text-lg">Still stuck? Ask us directly.</p>
      <a href={whatsappLink("Hi Khaleej Peptides! I have a question.")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
        <WhatsAppIcon /> Chat on WhatsApp
      </a>
    </div>
  );
}
