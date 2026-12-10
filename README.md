# FORME — Objects for Living

A premium furniture and home decor e-commerce concept: contemporary furniture, lighting, ceramics and natural textiles, presented with an editorial, architecture-led art direction.

> **Portfolio concept.** FORME is a fictional brand. Products, prices, availability and company details are illustrative. The shopping bag works on your device, but checkout is a clearly labelled demonstration: no payment details are collected, no payments are taken and no orders are placed.
>
> Website concept crafted by [CallMeSteph](https://portfolio-sable-phi-54.vercel.app/).

## Stack

- [Next.js 16](https://nextjs.org) App Router with Cache Components (every route is prerendered)
- React 19, TypeScript (strict)
- Tailwind CSS 4
- [Lucide](https://lucide.dev) icons
- `next/font` (Instrument Serif + Inter, self-hosted at build time)

No other runtime dependencies. No backend, database or payment integration.

## Routes

| Route | Description |
| --- | --- |
| `/` | Editorial homepage: hero, collections, selected pieces, philosophy, curated edit, lifestyle, newsletter (demo) |
| `/shop` | Full catalog with category filters, search and sorting, all synced to the URL (`?category=&q=&sort=`) |
| `/shop/[slug]` | Product page: gallery, details, quantity, add to bag, related pieces |
| `/collections/[slug]` | Category pages: `furniture`, `lighting`, `objects-decor`, `textiles` |
| `/about` | Brand story, principles, materials and a project disclosure |
| `/contact` | Studio details, enquiry form (demo), delivery & returns FAQ |
| `/cart` | Persistent shopping bag (localStorage) |
| `/checkout` | Demonstration notice: checkout and payments are not enabled |

Also: `sitemap.xml`, `robots.txt`, a custom 404 and an error boundary.

## Project structure

```
src/
  app/                 Routes, metadata, sitemap, robots, icon
  components/
    layout/            Announcement bar, header, desktop nav, mobile menu, search, footer
    home/              Homepage sections
    product/           Product card/grid, gallery, quantity selector, add to bag
    shop/              Client catalog (filters, search, sort) + skeleton
    cart/              Cart view, order summary, checkout demo
    contact/           Demo contact form
    ui/                Button styles, section heading, breadcrumbs
  lib/
    site.ts            Brand config, navigation, contact details, delivery rules
    products.ts        Product catalog (18 fictional products)
    categories.ts      Category definitions
    catalog.ts         Search, filter, sort and URL helpers
    cart-store.ts      Cart store (useSyncExternalStore + localStorage)
    format.ts          Currency formatting
    images.ts          Blur placeholders + photo framing (cover vs. toned mat), server-only
public/images/         Bundled, locally optimised photography
scripts/generate-blur.py  Regenerates blur-data.generated.ts and image-meta.generated.ts
```

## Development

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npx tsc --noEmit
npm run build && npm start
```

If you add or replace images in `public/images`, regenerate the image metadata with `python3 scripts/generate-blur.py` (requires Pillow). It writes the blur placeholders plus each photo's intrinsic size and an edge-sampled backdrop tone: wide shots and low-resolution details are then mounted whole on a matching mat (with a soft contact shadow) instead of being cropped or upscaled inside the 4:5 product frames.

## Deploying to Vercel

1. Import `CallMeSteph/forme-store` at [vercel.com/new](https://vercel.com/new). The framework preset is detected as **Next.js**. Keep the default build command (`next build`) and output settings.
2. Optional: set `NEXT_PUBLIC_SITE_URL` (for example `https://forme.example.com`) if you use a custom domain. Without it, canonical, Open Graph and sitemap URLs use Vercel's production domain (`VERCEL_PROJECT_PRODUCTION_URL`) automatically.
3. Deploy. Every route is prerendered at build time.

## Credits

Photography from [Unsplash](https://unsplash.com) contributors, used under the Unsplash License and bundled locally. All product names, descriptions and prices are fictional.
