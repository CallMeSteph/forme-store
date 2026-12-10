import type { Product } from "@/lib/products";
import { ProductCard } from "./product-card";

export function ProductGrid({
  products,
  preloadFirst = 0,
  headingLevel,
}: {
  products: Product[];
  preloadFirst?: number;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3 lg:gap-y-14 xl:grid-cols-4">
      {products.map((product, index) => (
        <li key={product.slug}>
          <ProductCard product={product} preload={index < preloadFirst} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}
