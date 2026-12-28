import { PlusIcon } from "./icons";

export default function Accordion({ title, open, children }: { title: string; open?: boolean; children: React.ReactNode }) {
  return (
    <details open={open} className="group border-b border-line">
      <summary className="flex min-h-14 items-center justify-between gap-4 py-3 font-semibold hover:text-gold-ink">
        {title}
        <PlusIcon className="shrink-0 text-gold-ink transition-transform group-open:rotate-45" />
      </summary>
      <div className="max-w-prose pb-5 leading-relaxed text-ink-soft">{children}</div>
    </details>
  );
}
