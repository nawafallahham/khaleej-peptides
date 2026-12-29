import Link from "next/link";
import { SUPPORT_EMAIL, WHATSAPP_DISPLAY, whatsappLink } from "@/lib/constants";
import { HAS_VIALS } from "@/lib/products";
import { LogoOnNavy } from "./Logo";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      ["/shop", "All products"],
      ...(HAS_VIALS ? [["/shop?format=pen", "Pens"], ["/shop?format=vial", "Vials"]] : [["/#deals", "Best value sizes"]]),
      ["/reviews", "Customer reviews"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["/coa", "Lab results (COAs)"],
      ...(HAS_VIALS ? [["/calculator", "Concentration calculator"]] : []),
      ["/faq", "FAQ"],
      ["/about", "About us"],
    ],
  },
  {
    title: "Help",
    links: [
      ["/contact", "Contact us"],
      ["/delivery", "Delivery and returns"],
      ["/terms", "Terms of sale"],
      ["/privacy-policy", "Privacy notice"],
      ["/compliance", "Research use policy"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="on-navy bg-navy-deep text-[#c5cddd]">
      <div className="shell grid gap-x-8 gap-y-10 py-14 sm:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div>
          <LogoOnNavy />
          <p className="mt-5 max-w-xs">Research-grade peptides in {HAS_VIALS ? "pens and vials" : "pre-filled pens"}, supplied across the United Arab Emirates.</p>
          <p className="mt-5 flex flex-col items-start">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex min-h-9 items-center font-semibold text-white hover:underline">
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="flex min-h-9 items-center hover:text-white hover:underline">{SUPPORT_EMAIL}</a>
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:contents">
          {COLUMNS.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="mb-2 font-semibold text-white">{c.title}</h2>
              <ul>
                {c.links.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="flex min-h-10 items-center hover:text-white hover:underline">{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="border-t border-navy-line">
        <div className="shell pb-24 pt-6 text-sm sm:pb-8">
          <p className="max-w-4xl leading-relaxed">
            <strong className="text-white">For laboratory research use only.</strong> All products are intended for in
            vitro laboratory research. They are not for human consumption or for therapeutic, diagnostic or veterinary
            use, and have not been evaluated by any regulatory authority.
          </p>
          <p className="mt-4">© {new Date().getFullYear()} Khaleej Peptides, Sharjah, United Arab Emirates</p>
        </div>
      </div>
    </footer>
  );
}
