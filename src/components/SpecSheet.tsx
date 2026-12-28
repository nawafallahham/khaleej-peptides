import { formatLabel, minPurity, type Product } from "@/lib/products";

export const STORAGE = "−20 °C, protected from light";

/** Certificate data for a product, as label and value rows. Blends skip what doesn't apply. */
export function specRows(p: Product): [string, string][] {
  const rows: [string, string | undefined][] = [
    ["Purity (HPLC)", minPurity(p)],
    ["Analysis method", "HPLC and mass spectrometry"],
    ["CAS number", p.molecular.cas],
    ["Molecular formula", p.molecular.formula],
    ["Molecular weight", p.molecular.weight],
    ["Sequence", p.molecular.sequence],
    ["Form", formatLabel(p)],
    ["Sizes", p.variants.map((v) => v.label).join(", ")],
    ["Storage", STORAGE],
  ];
  return rows.filter((r): r is [string, string] => Boolean(r[1]));
}

export default function SpecSheet({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="divide-y divide-line">
      {rows.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[8.5rem_1fr] gap-4 py-3 sm:grid-cols-[11rem_1fr]">
          <dt className="text-ink-soft">{k}</dt>
          <dd className="min-w-0 font-medium [overflow-wrap:anywhere]">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
