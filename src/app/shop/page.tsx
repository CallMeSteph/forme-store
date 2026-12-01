import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductCard } from "@/components/product/product-card";
import { Catalog } from "@/components/shop/catalog";
import { CatalogSkeleton } from "@/components/shop/catalog-skeleton";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { products } from "@/lib/products";

const description =
  "Browse the full FORME collection of contemporary furniture, lighting, ceramics and natural textiles. Filter by category, search by material and sort by price.";

export const metadata: Metadata = {
  title: "Shop all pieces",
  description,
  alternates: { canonical: "/shop" },
  openGraph: { title: "Shop all pieces — FORME", description, url: "/shop" },
  twitter: { title: "Shop all pieces — FORME", description },
};

export default function ShopPage() {
  // Cards are rendered on the server; the client catalog only decides which to show and in what order.
  const cards = Object.fromEntries(
    products.map((product, index) => [
      product.slug,
      <ProductCard
        key={product.slug}
        product={product}
        preload={index < 2}
        headingLevel="h2"
        sizes="(min-width: 1280px) 23vw, (min-width: 1024px) 31vw, 48vw"
      />,
    ]),
  );

  return (
    <div className="container-page pt-8 pb-24 sm:pt-10">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Shop" }]} />
      <header className="mt-8 grid gap-6 pb-10 sm:mt-10 lg:grid-cols-12 lg:items-end lg:pb-12">
        <h1 className="display text-[3.25rem] sm:text-[4.5rem] lg:col-span-7 lg:text-[5.5rem]">
          The <em className="italic">collection</em>
        </h1>
        <p className="max-w-md text-[0.9375rem] leading-7 text-ink-soft lg:col-span-5 lg:justify-self-end">
          {products.length} pieces in solid timber, stone, brass, stoneware and natural fibre —
          designed to work together, room by room.
        </p>
      </header>

      <Suspense fallback={<CatalogSkeleton />}>
        <Catalog cards={cards} />
      </Suspense>
    </div>
  );
}
