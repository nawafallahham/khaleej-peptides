import Link from "next/link";
import { FORM_LABEL, HAS_VIALS, PRODUCTS, formatPrice, fromPrice, type Form } from "@/lib/products";
import { FAQ } from "@/lib/faq";
import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/constants";
import Accordion from "@/components/Accordion";
import { HomeCatalogue } from "@/components/Catalogue";
import CoaSpotlight from "@/components/CoaSpotlight";
import Deals from "@/components/Deals";
import { ProductCutout } from "@/components/ProductPhoto";
import Reviews from "@/components/Reviews";
import { CardIcon, CheckIcon, FlaskIcon, SnowIcon, TruckIcon, WhatsAppIcon } from "@/components/icons";

const PROMISES = [
  { icon: TruckIcon, title: "24-hour dispatch", text: "Sent out within a day, anywhere in the UAE." },
  { icon: FlaskIcon, title: "Third-party tested", text: "HPLC and mass spectrometry, 99% purity or higher." },
  { icon: SnowIcon, title: "Cold-chain packed", text: "Sealed and kept cold from our door to yours." },
  { icon: CardIcon, title: "Card on delivery", text: "Pay the courier, or use a secure link beforehand." },
];

const HERO_VIALS = [
  { id: "glow-vial", src: "/products/glow-vial-70mg.png", label: "GLOW vial", place: "left-[12%] top-[14%] w-[22%] -rotate-6" },
  { id: "ghk-cu-vial", src: "/products/ghk-cu-vial-100mg.png", label: "GHK-Cu vial", place: "right-[10%] top-[8%] w-[22%] rotate-6" },
  { id: "retatrutide-vial", src: "/products/glp-x3-vial-60mg.jpg", label: "GLP-X3 vial", place: "left-[37%] top-0 w-[27%]" },
];

const FORMATS: { form: Form; tone: string; art: React.ReactNode }[] = [
  {
    form: "pen",
    tone: "bg-navy text-white",
    art: (
      <ProductCutout src="/products/cut/glp-x3-60mg.webp" alt="" form="pen" sizes="560px" className="absolute -right-[14%] top-[34%] h-auto w-[85%] max-w-none -rotate-[24deg] brightness-110" />
    ),
  },
  {
    form: "vial",
    tone: "bg-[#dfe6f0] text-ink",
    art: (
      <>
        <ProductCutout src="/products/mots-c-vial-40mg.png" alt="" form="vial" sizes="160px" className="absolute right-[27%] top-[16%] h-[92%] w-auto -rotate-6" />
        <ProductCutout src="/products/glp-x3-vial-60mg.jpg" alt="" form="vial" sizes="160px" className="absolute right-[6%] top-[9%] h-[104%] w-auto rotate-3" />
      </>
    ),
  },
];

export default function Home() {
  return (
    <>
      <section className="overflow-hidden bg-[radial-gradient(circle_at_75%_35%,#ffdf94,#f3b53f_62%)]">
        <div className="shell grid items-center gap-x-6 pb-9 pt-8 lg:min-h-[35rem] lg:grid-cols-[1fr_1.12fr] lg:py-10">
          <div className="contents lg:block">
            <div>
              <h1 className="font-display text-[clamp(2.2rem,1.2rem+3.3vw,3.9rem)] font-black leading-[0.98] tracking-[-0.035em] text-navy-deep [font-stretch:125%]">
                Lab-tested research peptides <span className="whitespace-nowrap">from {formatPrice(Math.min(...PRODUCTS.map(fromPrice)))}</span>
              </h1>
              <p className="mt-4 max-w-md text-lg font-medium text-navy lg:mt-5">
                99% purity or higher. Dispatched in 24 hours across the UAE. Pay by card when it arrives.
              </p>
            </div>
            <div className="order-last flex flex-col gap-2.5 sm:flex-row lg:mt-8">
              <Link href="#catalogue" className="btn-navy min-h-14 px-9 text-lg">Shop now</Link>
              <Link href="#deals" className="btn-ghost min-h-14 border-transparent px-7 text-lg">Best value sizes</Link>
            </div>
          </div>

          <div className="relative mx-auto my-5 aspect-[1.32] w-full max-w-[42rem] lg:my-0">
            {HERO_VIALS.map((v) => (
              <Link key={v.id} href={`/shop/${v.id}`} aria-label={v.label} className={`absolute ${v.place}`}>
                <ProductCutout src={v.src} alt="" form="vial" preload sizes="(min-width: 1024px) 210px, 32vw" className="h-auto w-full" />
              </Link>
            ))}
            <Link href="/shop/ss-31" aria-label="SS-31 pen" className="absolute bottom-0 left-0 w-full">
              <ProductCutout src="/products/ss-31-50mg.png" alt="Khaleej Peptides pen" form="pen" preload sizes="(min-width: 1024px) 680px, 100vw" className="h-auto w-full" />
            </Link>
          </div>
        </div>
      </section>

      <section aria-label="Why order from us" className="bg-navy text-white">
        <ul className="shell grid grid-cols-2 gap-x-6 gap-y-6 py-7 lg:grid-cols-4">
          {PROMISES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="sm:flex sm:gap-4">
              <Icon width={28} height={28} className="mb-2 shrink-0 text-gold sm:mb-0" />
              <div>
                <p className="font-bold">{title}</p>
                <p className="mt-0.5 text-[0.9375rem] leading-snug text-[#c5cddd]">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {HAS_VIALS && (
        <section aria-label="Shop by format" className="shell grid gap-3 pt-8 sm:grid-cols-2 sm:gap-4 sm:pt-12">
          {FORMATS.map((f) => {
            const items = PRODUCTS.filter((p) => p.form === f.form);
            return (
              <Link key={f.form} href={`/shop?format=${f.form}`} className={`group relative flex h-44 items-center overflow-hidden rounded-card p-6 sm:h-56 sm:p-8 ${f.tone}`}>
                <span className="relative z-10">
                  <span className="block font-display text-3xl font-black [font-stretch:125%] sm:text-4xl">{FORM_LABEL[f.form].many}</span>
                  <span className="mt-1 block font-medium">From {formatPrice(Math.min(...items.map(fromPrice)))}</span>
                  <span className="mt-4 inline-block rounded-control bg-gold px-4 py-2.5 font-bold text-navy-deep">Shop {items.length} {FORM_LABEL[f.form].many.toLowerCase()}</span>
                </span>
                {f.art}
              </Link>
            );
          })}
        </section>
      )}

      <section id="catalogue" className="shell py-12 sm:py-16">
        <h2 className="h-section mb-5">Shop everything</h2>
        <HomeCatalogue />
      </section>

      <Deals />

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
