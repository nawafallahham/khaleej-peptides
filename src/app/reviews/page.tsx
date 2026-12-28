import type { Metadata } from "next";
import { REVIEWS } from "@/lib/reviews";
import Breadcrumbs from "@/components/Breadcrumbs";
import ReviewCard, { RatingSummary } from "@/components/ReviewCard";
import WriteReview from "@/components/WriteReview";

export const metadata: Metadata = {
  title: "Customer Reviews | Khaleej Peptides",
  description: "Customer feedback on ordering, communication, and delivery from Khaleej Peptides.",
};

export default function ReviewsPage() {
  const newestFirst = [...REVIEWS].reverse();

  return (
    <div className="shell pb-20">
      <Breadcrumbs trail={[]} here="Reviews" />
      <h1 className="h-page mt-1">Customer reviews</h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-[17rem_1fr]">
        <div>
          <div className="lg:sticky lg:top-28">
            {REVIEWS.length > 0 && <RatingSummary reviews={REVIEWS} />}
            <div className="mt-6"><WriteReview /></div>
          </div>
        </div>
        {newestFirst.length === 0 ? (
          <p className="text-ink-soft">No reviews yet. Be the first to write one.</p>
        ) : (
          <div className="grid content-start gap-4 md:grid-cols-2">
            {newestFirst.map((r) => <ReviewCard key={r.id} review={r} />)}
          </div>
        )}
      </div>
    </div>
  );
}
