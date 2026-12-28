import Link from "next/link";
import { REVIEWS } from "@/lib/reviews";
import ReviewCard, { RatingSummary } from "./ReviewCard";
import WriteReview from "./WriteReview";

// Named reviews about ordering, packaging and paperwork. The rest are on /reviews.
const ON_HOME = ["r24", "r8", "r13", "r10"];

export default function Reviews() {
  const shown = ON_HOME.flatMap((id) => REVIEWS.find((r) => r.id === id) ?? []);
  if (!REVIEWS.length) return null;

  return (
    <section className="shell py-16 sm:py-24">
      <h2 className="h-section">What customers say</h2>
      <div className="mt-8 grid gap-10 lg:grid-cols-[17rem_1fr]">
        <div>
          <RatingSummary reviews={REVIEWS} />
          <div className="mt-6"><WriteReview /></div>
        </div>
        <div>
          <div className="grid gap-4 md:grid-cols-2">
            {shown.map((r) => <ReviewCard key={r.id} review={r} />)}
          </div>
          <Link href="/reviews" className="link mt-6 inline-block py-2">Read all {REVIEWS.length} reviews</Link>
        </div>
      </div>
    </section>
  );
}
