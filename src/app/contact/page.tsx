import type { Metadata } from "next";
import Link from "next/link";
import { SUPPORT_EMAIL, WHATSAPP_DISPLAY, whatsappLink } from "@/lib/constants";
import Breadcrumbs from "@/components/Breadcrumbs";
import { MailIcon, WhatsAppIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact | Khaleej Peptides",
  description: "Message Khaleej Peptides on WhatsApp or by email about orders, delivery and certificates.",
};

const TOPICS = [
  ["Ask about a product", "Hi Khaleej Peptides! I have a question about a product: "],
  ["Check on my order", "Hi Khaleej Peptides! I'd like an update on my order. My reference is: "],
  ["Request a batch COA", "Hi Khaleej Peptides! Please send me the batch COA for my order. My reference is: "],
  ["Ask about a larger order", "Hi Khaleej Peptides! I'd like to ask about a larger order: "],
];

export default function ContactPage() {
  return (
    <div className="shell pb-20">
      <Breadcrumbs trail={[]} here="Contact" />
      <h1 className="h-page mt-1">Contact us</h1>
      <p className="mt-4 max-w-xl text-lg text-ink-soft">WhatsApp is the quickest way to reach us. Pick a topic and we will start the message for you.</p>

      <div className="mt-8 grid gap-x-16 gap-y-12 lg:grid-cols-[1.4fr_1fr]">
        <ul className="divide-y divide-line border-y border-line">
          {TOPICS.map(([label, text]) => (
            <li key={label}>
              <a href={whatsappLink(text)} target="_blank" rel="noopener noreferrer" className="flex min-h-16 items-center justify-between gap-4 text-lg font-semibold hover:text-gold-ink">
                {label}
                <WhatsAppIcon width={24} height={24} className="shrink-0 text-[#0f7a41]" />
              </a>
            </li>
          ))}
        </ul>
        <div className="space-y-6">
          <p>
            <span className="flex items-center gap-2 font-semibold"><WhatsAppIcon /> WhatsApp</span>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link mt-1 inline-block py-1">{WHATSAPP_DISPLAY}</a>
          </p>
          <p>
            <span className="flex items-center gap-2 font-semibold"><MailIcon /> Email</span>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="link mt-1 inline-block py-1">{SUPPORT_EMAIL}</a>
          </p>
          <p>
            <span className="font-semibold">Business address</span>
            <span className="mt-1 block text-ink-soft">Sharjah, United Arab Emirates</span>
          </p>
          <p className="text-ink-soft">
            Many answers are already in the <Link href="/faq" className="link">FAQ</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
