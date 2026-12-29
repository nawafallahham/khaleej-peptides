import type { MetadataRoute } from "next";
import { HAS_VIALS, PRODUCTS } from "@/lib/products";
import { SITE_URL } from "@/lib/constants";

const PAGES = ["", "/shop", "/coa", "/reviews", "/faq", "/contact", "/delivery", ...(HAS_VIALS ? ["/calculator"] : []), "/about", "/terms", "/privacy-policy", "/compliance"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...PAGES, ...PRODUCTS.flatMap((p) => [`/shop/${p.id}`, `/coa/${p.id}`])].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
