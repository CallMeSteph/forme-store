import Link from "next/link";
import { ProductCard } from "@/components/product/product-card";
import { buttonStyles } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { getProduct, type Product } from "@/lib/products";

const SELECTED = ["atelier-lounge-chair", "aurum-pendant-cluster", "studio-ceramic-vase", "marlow-linen-bedding"];

export function SelectedPieces() {
  const selected = SELECTED.map(getProduct).filter((product): product is Product => !!product);

  return (
    <section aria-labelledby="selected-title" className="border-t border-line bg-paper">
      <div className="container-page py-20 sm:py-28">
        <SectionHeading
          id="selected-title"
          eyebrow="Selected pieces"
          title="Made to be lived with"
          action={
            <Link href="/shop" className={buttonStyles.text}>
              View all pieces
            </Link>
          }
        />
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:mt-14 lg:grid-cols-4 lg:gap-x-8">
          {selected.map((product) => (
            <li key={product.slug}>
              <ProductCard product={product} sizes="(min-width: 1024px) 23vw, 48vw" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
