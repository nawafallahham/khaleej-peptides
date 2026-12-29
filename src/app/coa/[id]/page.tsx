import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { PRODUCTS, coverImage, getProduct, isRetired } from "@/lib/products";
import { SUPPORT_EMAIL, whatsappLink } from "@/lib/constants";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LogoOnNavy } from "@/components/Logo";
import { ProductPhoto } from "@/components/ProductPhoto";
import SpecSheet, { specRows } from "@/components/SpecSheet";
import { WhatsAppIcon } from "@/components/icons";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) return { title: "COA not found | Khaleej Peptides" };
  return {
    title: `Certificate of Analysis — ${product.name} | Khaleej Peptides`,
    description: `Certificate of Analysis (COA) information for ${product.name}, research-grade material tested to ${product.purity} purity.`,
  };
}

export default async function CoaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);
  // Old links to products we no longer sell go to the pen version, or the full list.
  if (!product && isRetired(id)) {
    const pen = getProduct(id === "retatrutide-vial" ? "rt-10" : id.replace(/-vial$/, ""));
    redirect(pen ? `/coa/${pen.id}` : "/coa");
  }
  if (!product) notFound();

  return (
    <div className="shell pb-20">
      <Breadcrumbs trail={[["/coa", "Lab results"]]} here={`${product.name} ${product.form}`} />

      <div className="mt-2 grid gap-x-14 gap-y-10 lg:grid-cols-[1.35fr_1fr]">
        <article className="overflow-hidden rounded-card border border-line">
          <header className="on-navy flex items-center justify-between gap-4 bg-navy px-5 py-5 text-white sm:px-8">
            <LogoOnNavy />
            <span className="hidden text-[#c5cddd] sm:block">Batch specification</span>
          </header>
          <div className="px-5 py-7 sm:px-8">
            <p className="text-ink-soft">Certificate of Analysis</p>
            <h1 className="h-page mt-1">{product.name}</h1>
            {product.subtitle && <p className="mt-2 text-lg text-ink-soft">{product.subtitle}</p>}
            <div className="mt-6 border-t-2 border-gold">
              <SpecSheet rows={specRows(product)} />
            </div>
            <p className="mt-5 text-sm leading-relaxed text-ink-soft">
              Research use only. For laboratory research use, not for human consumption. Not evaluated by any regulatory
              authority.
            </p>
          </div>
        </article>

        <aside>
          <ProductPhoto
            src={coverImage(product)}
            alt={`${product.name} ${product.form}`}
            form={product.form}
            sizes="(min-width: 1024px) 480px, 100vw"
            className="aspect-square rounded-card sm:aspect-[4/3] lg:aspect-square"
          />
          <h2 className="mt-7 font-display text-2xl font-bold">Get the certificate for your batch</h2>
          <p className="mt-2 leading-relaxed text-ink-soft">
            A batch-specific certificate (identity and purity by HPLC and mass spectrometry) is available for every lot.
            Send us your order reference and we will reply with the PDF. You can also email{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="link">{SUPPORT_EMAIL}</a>.
          </p>
          <div className="mt-5 grid gap-2.5">
            <a
              href={whatsappLink(`Hi Khaleej Peptides! Please send me the batch COA for ${product.name} (${product.form}). My order reference is: `)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <WhatsAppIcon /> Request batch COA
            </a>
            <Link href={`/shop/${product.id}`} className="btn-ghost">View this product</Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
