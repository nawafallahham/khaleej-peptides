import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell py-24 text-center sm:py-32">
      <h1 className="h-page">We can’t find that page</h1>
      <p className="mx-auto mt-4 max-w-md text-lg text-ink-soft">The link may be old, or the product may no longer be in the catalogue.</p>
      <Link href="/shop" className="btn-primary mt-8">Browse all products</Link>
    </div>
  );
}
