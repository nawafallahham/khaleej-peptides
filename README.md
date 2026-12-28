# Khaleej Peptides

Storefront for Khaleej Peptides, built with Next.js. Orders are handed to WhatsApp; there is no payment processing on the site.

## Run it

```bash
npm install
npm run dev
```

The dev server runs on http://localhost:3100. Check changes with `npm run lint` and `npm run build`.

## Where things live

| To change | Edit |
| --- | --- |
| Products, sizes, prices, purity data | `src/lib/products.ts` |
| Product photos | `public/products/` |
| WhatsApp number, support email | `src/lib/constants.ts` |
| FAQ answers | `src/lib/faq.ts` |
| Emirates and payment options | `src/lib/checkout.ts` |
| Published reviews | `src/data/reviews.json` |
| Colours and shared styles | `src/app/globals.css` |

Environment variables are listed in `.env.example`.
