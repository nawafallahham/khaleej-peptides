import reviewsData from "@/data/reviews.json";

export interface Review {
  id: string;
  name: string;
  text: string;
  rating: number;
  /** ISO date (YYYY-MM-DD) the review went live */
  date?: string;
  /** product id(s) this review is about, when identifiable from the review text */
  productIds?: string[];
}

// Published, live reviews. New entries land here only via an approved
// pending-review issue (see src/lib/reviewQueue.ts) — never edited by hand
// mid-flight, so the admin approve action's read-modify-write against
// GitHub stays predictable.
export const REVIEWS: Review[] = reviewsData as Review[];

/** Real reviews that mention a given product, by id. */
export function reviewsForProduct(productId: string): Review[] {
  return REVIEWS.filter((r) => r.productIds?.includes(productId));
}

/** Average rating + count for a product, or null if it has no reviews yet. */
export function ratingForProduct(productId: string): { average: number; count: number } | null {
  const matches = reviewsForProduct(productId);
  if (matches.length === 0) return null;
  const average = matches.reduce((sum, r) => sum + r.rating, 0) / matches.length;
  return { average, count: matches.length };
}

/** Some imported reviews carry no real name (just "."), so show those as anonymous. */
export function reviewerName(r: Review): string {
  return /\p{L}/u.test(r.name) ? r.name : "Anonymous";
}

export interface ReviewSummary {
  count: number;
  average: number;
  /** number of reviews at 5, 4, 3, 2 and 1 stars, in that order */
  spread: { stars: number; count: number }[];
}

export function summarise(reviews: Review[]): ReviewSummary {
  const count = reviews.length;
  return {
    count,
    average: count ? reviews.reduce((s, r) => s + r.rating, 0) / count : 0,
    spread: [5, 4, 3, 2, 1].map((stars) => ({
      stars,
      count: reviews.filter((r) => Math.round(r.rating) === stars).length,
    })),
  };
}
