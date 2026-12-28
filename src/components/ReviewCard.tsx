import Link from "next/link";
import { getProduct } from "@/lib/products";
import { reviewerName, summarise, type Review } from "@/lib/reviews";
import { StarIcon } from "./icons";

export function Stars({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <span className="flex items-center gap-0.5" role="img" aria-label={`${rating.toFixed(1).replace(".0", "")} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((n) => (
        <span key={n} className="relative">
          <StarIcon width={size} height={size} className="text-line" />
          <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${Math.min(1, Math.max(0, rating - n)) * 100}%` }}>
            <StarIcon width={size} height={size} className="text-gold" />
          </span>
        </span>
      ))}
    </span>
  );
}

function formatReviewDate(date?: string): string | null {
  const parsed = date ? new Date(`${date}T00:00:00Z`) : null;
  if (!parsed || Number.isNaN(parsed.getTime())) return null;
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(parsed);
}

export default function ReviewCard({ review, showProduct = true }: { review: Review; showProduct?: boolean }) {
  const product = showProduct && review.productIds?.[0] ? getProduct(review.productIds[0]) : undefined;
  return (
    <article className="surface-card flex h-full flex-col p-5">
      <Stars rating={review.rating} />
      <p className="mt-3 leading-relaxed">{review.text}</p>
      <p className="mt-auto pt-4 text-sm text-ink-soft">
        <span className="font-semibold text-ink">{reviewerName(review)}</span>
        {formatReviewDate(review.date) && <>, {formatReviewDate(review.date)}</>}
        {product && (
          <Link href={`/shop/${product.id}`} className="mt-1 block w-fit py-1 underline underline-offset-4 hover:text-ink">
            {product.name}
          </Link>
        )}
      </p>
    </article>
  );
}

/** Average and star spread, always worked out from the reviews passed in. */
export function RatingSummary({ reviews }: { reviews: Review[] }) {
  const { count, average, spread } = summarise(reviews);
  return (
    <div>
      <p className="font-display text-5xl font-bold tracking-tight">{average.toFixed(1)}</p>
      <div className="mt-2"><Stars rating={average} size={20} /></div>
      <p className="mt-2 text-ink-soft">Based on {count} {count === 1 ? "review" : "reviews"}</p>
      <ul className="mt-5 space-y-2">
        {spread.map((s) => (
          <li key={s.stars} className="flex items-center gap-3 text-sm">
            <span className="w-12 shrink-0">{s.stars} star</span>
            <span className="h-2 flex-1 overflow-hidden rounded-full bg-line">
              <span className="block h-full rounded-full bg-gold" style={{ width: `${(s.count / count) * 100}%` }} />
            </span>
            <span className="w-6 shrink-0 text-right text-ink-soft">{s.count}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
