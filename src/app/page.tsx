import Link from "next/link";
import { PRODUCTS } from "@/lib/products";
import { FAQ } from "@/lib/faq";
import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/constants";
import Accordion from "@/components/Accordion";
import { HomeCatalogue } from "@/components/Catalogue";
import CoaSpotlight from "@/components/CoaSpotlight";
import { ProductPhoto } from "@/components/ProductPhoto";
import Reviews from "@/components/Reviews";
import { CardIcon, CheckIcon, FlaskIcon, SnowIcon, TruckIcon, WhatsAppIcon } from "@/components/icons";

const PROMISES = [
  { icon: TruckIcon, title: "24-hour dispatch", text: "Sent out within a day, anywhere in the UAE." },
  { icon: FlaskIcon, title: "Third-party tested", text: "HPLC and mass spectrometry, 99% purity or higher." },
  { icon: SnowIcon, title: "Cold-chain packed", text: "Sealed and kept cold from our door to yours." },
  { icon: CardIcon, title: "Card on delivery", text: "Pay the courier, or use a secure link beforehand." },
];

const HERO_VIALS = [
  { id: "retatrutide-vial", src: "/products/retatrutide-vial-60mg.png", label: "GLP3 Reta vial" },
  { id: "klow-vial", src: "/products/klow-vial-80mg.png", label: "KLOW vial" },
  { id: "ghk-cu-vial", src: "/products/ghk-cu-vial-100mg.png", label: "GHK-Cu vial" },
];

export default function Home() {
  return (
    <>
      <section className="shell grid items-center gap-x-14 gap-y-7 pb-10 pt-7 sm:pt-12 lg:grid-cols-[1fr_1.15fr] lg:pb-16 lg:pt-14">
        <div className="contents lg:block">
          <div>
            <h1 className="font-display text-[clamp(2.15rem,1.3rem+3.6vw,4rem)] font-extrabold leading-[1.03] tracking-[-0.03em]">
              Lab-tested research peptides, delivered across the UAE
            </h1>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-soft lg:mt-6">
              {PRODUCTS.length} pens and vials, each tested to 99% purity or higher. Order in a few taps and we confirm on WhatsApp.
            </p>
          </div>
          <div className="order-last flex flex-col gap-2.5 sm:flex-row lg:mt-8">
            <Link href="/shop" className="btn-primary px-8">Shop all products</Link>
            <Link href="/coa" className="btn-ghost px-8">See lab results</Link>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          <Link href="/shop/ss-31" aria-label="SS-31 pen" className="col-span-3">
            <ProductPhoto
              src="/products/ss-31-50mg.png"
              alt="Khaleej Peptides SS-31 50 mg pen beside its box on marble"
              form="pen"
              preload
              sizes="(min-width: 1280px) 660px, (min-width: 1024px) 52vw, 100vw"
              className="aspect-[1900/828] rounded-card [&_img]:[mask-image:none]"
            />
          </Link>
          {HERO_VIALS.map((v) => (
            <Link key={v.id} href={`/shop/${v.id}`} aria-label={v.label}>
              <ProductPhoto src={v.src} alt="" form="vial" sizes="(min-width: 1024px) 220px, 33vw" className="aspect-square rounded-card" />
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Why order from us" className="border-y border-line bg-wash">
        <ul className="shell grid grid-cols-2 gap-x-6 gap-y-7 py-8 lg:grid-cols-4">
          {PROMISES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="sm:flex sm:gap-4">
              <Icon width={28} height={28} className="mb-2 shrink-0 text-gold-ink sm:mb-0" />
              <div>
                <p className="font-semibold">{title}</p>
                <p className="mt-0.5 text-[0.9375rem] leading-snug text-ink-soft">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="catalogue" className="shell py-14 sm:py-20">
        <h2 className="h-section mb-4">Shop pens and vials</h2>
        <HomeCatalogue />
      </section>

      <section className="bg-wash">
        <div className="shell grid items-center gap-x-20 gap-y-10 py-16 sm:py-24 lg:grid-cols-[1fr_30rem]">
          <div>
            <h2 className="h-section">Check the purity before you buy</h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-ink-soft">
              Every product has a certificate page with its identity and purity data. When your order ships, ask for the
              certificate for your exact batch.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Tested by HPLC and mass spectrometry",
                "99% minimum purity on every compound",
                "CAS number, formula and weight listed",
                "Batch certificates available on request",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <CheckIcon className="mt-0.5 shrink-0 text-gold-ink" /> {t}
                </li>
              ))}
            </ul>
            <Link href="/coa" className="btn-navy mt-8 w-full sm:w-auto">Browse the COA library</Link>
          </div>
          <CoaSpotlight />
        </div>
      </section>

      <Reviews />

      <section className="border-t border-line">
        <div className="shell grid gap-x-20 gap-y-8 py-16 sm:py-24 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="h-section">Need a hand?</h2>
            <p className="mt-3 max-w-sm text-lg text-ink-soft">The questions we get most. For anything else, message us directly.</p>
            <a href={whatsappLink("Hi Khaleej Peptides! I have a question.")} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-6 w-full sm:w-auto">
              <WhatsAppIcon /> {WHATSAPP_DISPLAY}
            </a>
          </div>
          <div>
            <div className="border-t border-line">
              {FAQ.slice(0, 5).map((f) => <Accordion key={f.q} title={f.q}>{f.a}</Accordion>)}
            </div>
            <Link href="/faq" className="link mt-5 inline-block py-2">See every question</Link>
          </div>
        </div>
      </section>
    </>
  );
}
