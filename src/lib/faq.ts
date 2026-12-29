import { HAS_VIALS } from "./products";

export const FAQ: { q: string; a: string }[] = [
  {
    q: "How do I place an order?",
    a: "Add what you need to the cart, fill in your delivery details, and press “Send order on WhatsApp”. Your order opens in WhatsApp as a ready-written message. Press send and we reply to confirm availability and delivery.",
  },
  {
    q: "Which payment methods do you accept?",
    a: "Card on delivery, or card online. If you choose online, we send a secure payment link on WhatsApp before dispatch.",
  },
  {
    q: "How long does delivery take?",
    a: "Orders are dispatched within 24 hours across the UAE. We confirm the delivery time and any delivery charge with you on WhatsApp.",
  },
  ...(HAS_VIALS
    ? [
        {
          q: "What is the difference between pens and vials?",
          a: "Pens come pre-filled, so there is no reconstitution step. Vials hold lyophilised powder that you reconstitute in the lab, which gives you control over concentration.",
        },
      ]
    : []),
  {
    q: "Can I see a Certificate of Analysis?",
    a: "Yes. The COA library lists identity and purity data for every product. The batch-specific certificate for the lot you receive is available on request by WhatsApp or email.",
  },
  {
    q: "How should products be stored?",
    a: "Store at −20 °C, protected from light.",
  },
  {
    q: "Can I return an order?",
    a: "Approved returns must be unopened, unused, in original packaging, and requested within 30 days of delivery. Refunds go back to your original payment method within 5 to 10 business days of approval.",
  },
  {
    q: "Who can buy from Khaleej Peptides?",
    a: "Qualified researchers aged 21 or over, for in vitro laboratory research only. Nothing we sell is for human or animal use.",
  },
];
