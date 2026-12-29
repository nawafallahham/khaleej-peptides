import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { FOCUS_META, PRODUCTS, coverImage, formatLabel, getProduct, isRetired } from "@/lib/products";
import ProductDetail from "@/components/ProductDetail";
import ProductCard from "@/components/ProductCard";
import ReviewCard, { RatingSummary } from "@/components/ReviewCard";
import WriteReview from "@/components/WriteReview";
import { reviewsForProduct } from "@/lib/reviews";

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
  if (!product) return { title: "Not found | Khaleej Peptides" };
  const titleTag = `${product.name} (${formatLabel(product)}) | Khaleej Peptides`;
  return {
    title: titleTag,
    description: product.mechanism,
    openGraph: {
      title: titleTag,
      description: product.mechanism,
      images: product.images?.[0] ?? coverImage(product),
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);
  // Old links to products we no longer sell go to the pen version, or the full list.
  if (!product && isRetired(id)) {
    const pen = getProduct(id === "retatrutide-vial" ? "rt-10" : id.replace(/-vial$/, ""));
    redirect(pen ? `/shop/${pen.id}` : "/shop");
  }
  if (!product) notFound();

  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && p.form === product.form && p.focus.includes(product.focus[0])
  ).slice(0, 4);

  const reviews = reviewsForProduct(product.id).reverse();

  return (
    <div className="pb-20">
      <ProductDetail key={product.id} product={product} />

      <section id="reviews" className="shell mt-16 border-t border-line pt-12 sm:mt-20">
        <h2 className="h-section">Reviews</h2>
        {reviews.length > 0 ? (
          <div className="mt-6 grid gap-10 lg:grid-cols-[17rem_1fr]">
            <div>
              <RatingSummary reviews={reviews} />
              <div className="mt-6"><WriteReview productId={product.id} productName={product.name} /></div>
            </div>
            <div className="grid content-start gap-4 md:grid-cols-2">
              {reviews.map((r) => <ReviewCard key={r.id} review={r} showProduct={false} />)}
            </div>
          </div>
        ) : (
          <div className="mt-4">
            <p className="mb-4 text-ink-soft">No reviews for this product yet. If you have ordered it, tell others how it went.</p>
            <WriteReview productId={product.id} productName={product.name} />
          </div>
        )}
      </section>

      {related.length > 0 && (
        <section className="shell mt-16 sm:mt-20">
          <h2 className="h-section">More in {FOCUS_META[product.focus[0]].title}</h2>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {related.map((p) => <li key={p.id}><ProductCard product={p} /></li>)}
          </ul>
        </section>
      )}
    </div>
  );
}
