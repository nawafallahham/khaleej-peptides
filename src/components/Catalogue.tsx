"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { FOCUS_META, FORM_LABEL, HAS_VIALS, PRODUCTS, fromPrice, type Focus, type Form, type Product } from "@/lib/products";
import ProductCard from "./ProductCard";

type Sort = "featured" | "low" | "high" | "az";
interface Filter {
  form: Form | null;
  area: Focus | null;
}

const AREAS = Object.keys(FOCUS_META) as Focus[];
const FORMS: (Form | null)[] = [null, "pen", "vial"];
const ALL: Filter = { form: null, area: null };

const matches = (p: Product, f: Filter) => (!f.form || p.form === f.form) && (!f.area || p.focus.includes(f.area));
const count = (f: Filter) => PRODUCTS.filter((p) => matches(p, f)).length;

const SORTS: Record<Sort, (a: Product, b: Product) => number> = {
  featured: (a, b) => Number(!!b.featured) - Number(!!a.featured),
  low: (a, b) => fromPrice(a) - fromPrice(b),
  high: (a, b) => fromPrice(b) - fromPrice(a),
  az: (a, b) => a.name.localeCompare(b.name),
};

function Grid({ filter, onFilter, initial }: { filter: Filter; onFilter: (f: Filter) => void; initial?: number }) {
  const [sort, setSort] = useState<Sort>("featured");
  const [expanded, setExpanded] = useState(false);

  const list = useMemo(() => PRODUCTS.filter((p) => matches(p, filter)).sort(SORTS[sort]), [filter, sort]);
  const shown = initial && !expanded ? list.slice(0, initial) : list;
  const hidden = list.length - shown.length;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        {HAS_VIALS && (
          <div className="grid w-full grid-cols-3 gap-1 rounded-control bg-wash p-1 sm:w-auto" role="group" aria-label="Format">
            {FORMS.map((f) => (
              <button
                key={f ?? "all"}
                aria-pressed={filter.form === f}
                onClick={() => onFilter({ ...filter, form: f })}
                className={`min-h-11 rounded-md px-5 font-bold ${filter.form === f ? "bg-navy text-white" : "text-ink-soft hover:text-ink"}`}
              >
                {f ? FORM_LABEL[f].many : "All"}
              </button>
            ))}
          </div>
        )}
        <p className="text-ink-soft" aria-live="polite">{list.length} {list.length === 1 ? "product" : "products"}</p>
        <select aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="input ml-auto w-auto font-semibold">
          <option value="featured">Best sellers first</option>
          <option value="low">Price, low to high</option>
          <option value="high">Price, high to low</option>
          <option value="az">Name, A to Z</option>
        </select>
      </div>

      <div className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Research area">
        {[null, ...AREAS].map((a) => (
          <button
            key={a ?? "all"}
            aria-pressed={filter.area === a}
            onClick={() => onFilter({ ...filter, area: a })}
            className={`min-h-11 shrink-0 rounded-full border-2 px-4 text-[0.9375rem] font-semibold ${
              filter.area === a ? "border-navy bg-white text-ink" : "border-line bg-white text-ink-soft hover:border-[#aab4c5]"
            }`}
          >
            {a ? FOCUS_META[a].title : "All areas"} <span className="font-normal">({count({ ...filter, area: a })})</span>
          </button>
        ))}
      </div>

      <div className="mt-5">
          {list.length === 0 ? (
            <div className="rounded-card bg-wash px-6 py-14 text-center">
              <p className="font-semibold">Nothing in this area comes in that format.</p>
              <button onClick={() => onFilter(ALL)} className="btn-ghost mt-4">Show all products</button>
            </div>
          ) : (
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
              {shown.map((p) => (
                <li key={p.id}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          )}

          {hidden > 0 && (
            <div className="mt-8 text-center">
              <button onClick={() => setExpanded(true)} className="btn-ghost w-full sm:w-auto">
                Show all {list.length} products
              </button>
            </div>
          )}
      </div>
    </div>
  );
}

/** Catalogue on the home page: filters stay local so the URL is left alone. */
export function HomeCatalogue() {
  const [filter, setFilter] = useState<Filter>(ALL);
  return <Grid filter={filter} onFilter={setFilter} initial={12} />;
}

/** Catalogue on /shop: filters live in the URL so they can be linked and shared. */
export function ShopCatalogue() {
  const params = useSearchParams();
  const form = params.get("format");
  const area = params.get("area");
  const filter = useMemo<Filter>(
    () => ({
      form: HAS_VIALS && (form === "pen" || form === "vial") ? form : null,
      area: AREAS.includes(area as Focus) ? (area as Focus) : null,
    }),
    [form, area]
  );

  function setFilter(f: Filter) {
    const next = new URLSearchParams(params);
    if (f.form) next.set("format", f.form);
    else next.delete("format");
    if (f.area) next.set("area", f.area);
    else next.delete("area");
    const qs = next.toString();
    window.history.replaceState(null, "", qs ? `/shop?${qs}` : "/shop");
  }

  return <Grid filter={filter} onFilter={setFilter} />;
}

/** Server-rendered stand-in while the URL is read, so products are in the first HTML. */
export function CatalogueFallback() {
  return <Grid filter={ALL} onFilter={() => {}} />;
}
