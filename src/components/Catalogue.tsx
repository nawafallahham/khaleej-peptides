"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { FOCUS_META, FORM_LABEL, PRODUCTS, fromPrice, type Focus, type Form, type Product } from "@/lib/products";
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
      <div className="flex border-b border-line" role="group" aria-label="Format">
        {FORMS.map((f) => (
          <button
            key={f ?? "all"}
            aria-pressed={filter.form === f}
            onClick={() => onFilter({ ...filter, form: f })}
            className={`-mb-px min-h-12 border-b-2 px-4 font-semibold first:pl-0 sm:px-5 ${
              filter.form === f ? "border-navy text-ink" : "border-transparent text-ink-soft hover:text-ink"
            }`}
          >
            {f ? FORM_LABEL[f].many : "All"}
          </button>
        ))}
      </div>

      <div className="mt-5 gap-10 lg:grid lg:grid-cols-[13.5rem_1fr]">
        <div className="hidden lg:block">
          <div className="sticky top-28">
            <p className="mb-2 px-3 font-semibold">Research area</p>
            <ul>
              {[null, ...AREAS].map((a) => {
                const on = filter.area === a;
                return (
                  <li key={a ?? "all"}>
                    <button
                      aria-pressed={on}
                      onClick={() => onFilter({ ...filter, area: a })}
                      className={`flex min-h-10 w-full items-center justify-between gap-3 rounded-control px-3 text-left text-[0.9375rem] ${
                        on ? "bg-navy font-semibold text-white" : "text-ink-soft hover:bg-wash hover:text-ink"
                      }`}
                    >
                      {a ? FOCUS_META[a].title : "All areas"}
                      <span>{count({ ...filter, area: a })}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="min-w-0">
          <div className="mb-4 grid grid-cols-2 items-center gap-3 lg:flex lg:justify-between">
            <p className="hidden text-ink-soft lg:block" aria-live="polite">
              {list.length} {list.length === 1 ? "product" : "products"}
            </p>
            <select
              aria-label="Research area"
              value={filter.area ?? ""}
              onChange={(e) => onFilter({ ...filter, area: (e.target.value || null) as Focus | null })}
              className="input lg:hidden"
            >
              <option value="">All areas ({count({ ...filter, area: null })})</option>
              {AREAS.map((a) => (
                <option key={a} value={a}>
                  {FOCUS_META[a].title} ({count({ ...filter, area: a })})
                </option>
              ))}
            </select>
            <select aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="input lg:w-52">
              <option value="featured">Best sellers first</option>
              <option value="low">Price, low to high</option>
              <option value="high">Price, high to low</option>
              <option value="az">Name, A to Z</option>
            </select>
          </div>

          {list.length === 0 ? (
            <div className="rounded-card bg-wash px-6 py-14 text-center">
              <p className="font-semibold">Nothing in this area comes in that format.</p>
              <button onClick={() => onFilter(ALL)} className="btn-ghost mt-4">Show all products</button>
            </div>
          ) : (
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
              {shown.map((p, i) => (
                // the short home list ends on a full row in both the 2 and 3 column layouts
                <li key={p.id} className={hidden > 0 && i === shown.length - 1 ? "hidden md:block" : undefined}>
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
    </div>
  );
}

/** Catalogue on the home page: filters stay local so the URL is left alone. */
export function HomeCatalogue() {
  const [filter, setFilter] = useState<Filter>(ALL);
  return <Grid filter={filter} onFilter={setFilter} initial={9} />;
}

/** Catalogue on /shop: filters live in the URL so they can be linked and shared. */
export function ShopCatalogue() {
  const params = useSearchParams();
  const form = params.get("format");
  const area = params.get("area");
  const filter = useMemo<Filter>(
    () => ({
      form: form === "pen" || form === "vial" ? form : null,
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
