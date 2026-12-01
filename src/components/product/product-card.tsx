import Image from "next/image";
import Link from "next/link";
import { getCategory } from "@/lib/categories";
import { formatPrice } from "@/lib/format";
import { blurProps } from "@/lib/images";
import { availabilityLabel, type Product } from "@/lib/products";

type Props = {
  product: Product;
  sizes?: string;
  preload?: boolean;
  headingLevel?: "h2" | "h3";
};

/** Server component. The second gallery image fades in on hover for devices that support it. */
export function ProductCard({
  product,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw",
  preload = false,
  headingLevel = "h3",
}: Props) {
  const [primary, secondary] = product.images;
  const category = getCategory(product.category);
  const Heading = headingLevel;
  const badge = product.isNew ? "New" : product.availability === "low-stock" ? "Few left" : null;

  return (
    <article className="group relative">
      <div className="relative aspect-[4/5] overflow-hidden bg-sand">
        <Image
          src={primary.src}
          alt={primary.alt}
          fill
          sizes={sizes}
          preload={preload}
          {...blurProps(primary.src)}
          className="object-cover transition-transform duration-[900ms] ease-[var(--ease-soft)] group-hover:scale-[1.03]"
          style={{ objectPosition: primary.focus }}
        />
        {secondary ? (
          <Image
            src={secondary.src}
            alt=""
            fill
            sizes={sizes}
            className="object-cover opacity-0 transition-opacity duration-500 ease-[var(--ease-soft)] [@media(hover:hover)]:group-hover:opacity-100"
          />
        ) : null}
        {badge ? (
          <span className="eyebrow absolute top-3 left-3 bg-paper/95 px-2 py-1 text-[0.625rem] text-ink">
            {badge}
          </span>
        ) : null}
      </div>

      <div className="mt-3 flex flex-col gap-1 sm:mt-4 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <Heading className="font-serif text-[1.25rem] leading-tight sm:text-[1.375rem]">
            <Link
              href={`/shop/${product.slug}`}
              className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
            >
              {product.name}
            </Link>
          </Heading>
          <p className="mt-1 text-[0.8125rem] text-ink-soft">
            {category?.name}
            <span className="sr-only">. {availabilityLabel[product.availability].label}</span>
          </p>
        </div>
        <p className="shrink-0 text-[0.9375rem] tabular-nums sm:pt-1">{formatPrice(product.price)}</p>
      </div>
      {/* Visible focus ring for the stretched link */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 hidden outline-2 outline-offset-0 outline-ink group-has-[a:focus-visible]:block"
      />
    </article>
  );
}
