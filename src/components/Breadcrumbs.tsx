import Link from "next/link";

export default function Breadcrumbs({ trail, here }: { trail: [href: string, label: string][]; here: string }) {
  return (
    <nav aria-label="Breadcrumb" className="py-4 text-sm text-ink-soft">
      <ol className="flex flex-wrap items-center gap-x-2">
        {[["/", "Home"] as const, ...trail].map(([href, label]) => (
          <li key={href} className="flex items-center gap-2">
            <Link href={href} className="py-1 hover:text-ink hover:underline">{label}</Link>
            <span aria-hidden>/</span>
          </li>
        ))}
        <li aria-current="page" className="text-ink">{here}</li>
      </ol>
    </nav>
  );
}
