import type { Metadata } from "next";
import Link from "next/link";
import { SUPPORT_EMAIL, whatsappLink } from "@/lib/constants";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Delivery and Returns | Khaleej Peptides",
  description: "How Khaleej Peptides dispatches orders across the UAE, how delivery is confirmed, and how returns work.",
};

export default function DeliveryPage() {
  return (
    <div className="shell pb-20">
      <Breadcrumbs trail={[]} here="Delivery and returns" />
      <h1 className="h-page mt-1">Delivery and returns</h1>
      <div className="mt-8 max-w-2xl space-y-10 text-lg leading-relaxed text-ink-soft [&_h2]:mb-2 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink">
        <section>
          <h2>Where and when</h2>
          <p>We ship within the United Arab Emirates, to all seven emirates. Orders are dispatched within 24 hours. We confirm the delivery time and any delivery charge with you on WhatsApp before the order goes out.</p>
        </section>
        <section>
          <h2>Packaging</h2>
          <p>Products leave us sealed, in cold-chain packaging. Once they arrive, store them at −20 °C and protect them from light.</p>
        </section>
        <section>
          <h2>Payment</h2>
          <p>Pay by card when the courier hands over your order, or by secure payment link before dispatch.</p>
        </section>
        <section>
          <h2>Returns and refunds</h2>
          <p>Request a return within 48 hours of delivery. Items must be unopened, unused and in their original packaging. Once a return is approved, we refund your original payment method within 5 to 10 business days. Delivery charges are not refunded unless the return is due to our error.</p>
          <p className="mt-3">
            To start one, <a className="link" href={whatsappLink("Hi Khaleej Peptides! I'd like to request a return. My order reference is: ")} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a> or email{" "}
            <a className="link" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. The full terms are in our <Link className="link" href="/terms">Terms of sale</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
