import Link from "next/link";
import { getCategory } from "@/lib/categories";
import { formatPrice } from "@/lib/format";
import { blurProps, frameFor } from "@/lib/images";
import { availabilityLabel, type Product } from "@/lib/products";
import { FramedImage } from "./framed-image";

type Props = {
  product: Product;
  sizes?: string;
  preload?: boolean;
  headingLevel?: "h2" | "h3";
};

/** Matches the product grids: 2 columns up to lg, 3 at lg, 4 at xl. */
const DEFAULT_SIZES = "(min-width: 1280px) 23vw, (min-width: 1024px) 31vw, 48vw";

/** Server component. The second gallery image fades in on hover for devices that support it. */
export function ProductCard({ product, sizes = DEFAULT_SIZES, preload = false, headingLevel = "h3" }: Props) {
  const [primary, secondary] = product.images;
  const category = getCategory(product.category);
  const Heading = headingLevel;
  const badge = product.isNew ? "New" : product.availability === "low-stock" ? "Few left" : null;
  const availability = availabilityLabel[product.availability];

  return (
    <article className="group relative">
      <div className="relative aspect-[4/5] overflow-hidden bg-sand">
        <FramedImage
          src={primary.src}
          alt={primary.alt}
          frame={frameFor(primary.src)}
          sizes={sizes}
          preload={preload}
          focus={primary.focus}
          blurDataURL={blurProps(primary.src).blurDataURL}
          className="transition-transform duration-[900ms] ease-[var(--ease-soft)] group-hover:scale-[1.03]"
        />
        {secondary ? (
          <div className="absolute inset-0 opacity-0 transition-opacity duration-500 ease-[var(--ease-soft)] [@media(hover:hover)]:group-hover:opacity-100">
            <FramedImage src={secondary.src} alt="" ariaHidden frame={frameFor(secondary.src)} sizes={sizes} />
          </div>
        ) : null}
        {/* Hairline keeps pale photos from dissolving into the ivory page. */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 ring-1 ring-ink/[0.06] ring-inset" />
        {badge ? (
          <span className="eyebrow absolute top-3 left-3 bg-paper/95 px-2 py-1 text-[0.625rem] text-ink shadow-[0_1px_2px_rgb(32_32_30/0.08)]">
            {badge}
          </span>
        ) : null}
      </div>

      <div className="mt-3 flex flex-col gap-1 sm:mt-4 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <Heading className="font-serif text-[1.1875rem] leading-[1.15] text-balance sm:text-[1.375rem]">
            <Link
              href={`/shop/${product.slug}`}
              className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
            >
              {product.name}
            </Link>
          </Heading>
          <p className="mt-1 text-[0.8125rem] leading-5 text-ink-soft">
            {category?.name}
            {product.availability === "made-to-order" ? (
              <>
                <span aria-hidden="true" className="mx-1.5 text-stone">
                  ·
                </span>
                {availability.label}
              </>
            ) : (
              <span className="sr-only">. {availability.label}</span>
            )}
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
