import type { NextConfig } from "next";

// Short links that were shared before. Plain redirects, the same for every visitor.
const SHORT_LINKS: Record<string, string> = {
  offer: "/shop",
  retatrutide: "/shop/rt-10",
  "reta-cag": "/shop/retatrutide-cagrilintide",
  cjc: "/shop/cjc-ipamorelin",
  tesamorelin: "/shop/tesamorelin",
  bpc: "/shop/bpc-157",
  ghk: "/shop/ghk-cu",
  "glow-pen": "/shop/glow",
  "klow-pen": "/shop/klow",
  wolverine: "/shop/wolverine",
  pt141: "/shop/pt-141",
  kisspeptin: "/shop/kisspeptin",
  "slu-pp": "/shop/slu-pp-223",
  semax: "/shop/semax",
  "glow-vial": "/shop/glow-vial",
  "klow-vial": "/shop/klow-vial",
  "mots-c-vial": "/shop/mots-c-vial",
  "wolverine-vial": "/shop/wolverine-vial",
  "cjc-vial": "/shop/cjc-ipamorelin-vial",
  "tesamorelin-vial": "/shop/tesamorelin-vial",
};

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  async redirects() {
    return [
      // Cycle Tracker was removed — send old bookmarks/indexed URLs home.
      // Next emits 308 (permanent) here, which search engines treat like a 301.
      {
        source: "/tracker",
        destination: "/",
        permanent: true,
      },
      // Tirzepatide removed from the catalogue — redirect its old product URL.
      {
        source: "/shop/tirzepatide",
        destination: "/shop",
        permanent: true,
      },
      ...Object.entries(SHORT_LINKS).flatMap(([slug, destination]) => [
        { source: `/go/${slug}`, destination, permanent: false },
        { source: `/go/${slug}/api`, destination, permanent: false },
      ]),
      { source: "/go/:path*", destination: "/shop", permanent: false },
    ];
  },
};

export default nextConfig;
