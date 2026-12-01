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
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 lg:gap-y-14 xl:grid-cols-4">
      {products.map((product, index) => (
        <li key={product.slug}>
          <ProductCard product={product} preload={index < preloadFirst} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}
