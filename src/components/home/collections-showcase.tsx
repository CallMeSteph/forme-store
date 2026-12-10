import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { getCategory, type Category, type CategorySlug } from "@/lib/categories";
import { pluralize } from "@/lib/format";
import { FramedImage } from "@/components/product/framed-image";
import { blurProps, presentationFor } from "@/lib/images";
import { getProductsByCategory } from "@/lib/products";

/** Varied proportions give the grid an editorial rhythm rather than four equal tiles. */
const layout: Record<CategorySlug, { cell: string; frame: string; sizes: string }> = {
  furniture: {
    cell: "col-span-2 lg:col-span-7",
    frame: "aspect-[4/3] lg:aspect-[7/6]",
    sizes: "(min-width: 1024px) 56vw, 100vw",
  },
  lighting: {
    cell: "col-span-1 lg:col-span-5 lg:mt-28",
    frame: "aspect-[3/4] lg:aspect-[5/6]",
    sizes: "(min-width: 1024px) 40vw, 50vw",
  },
  "objects-decor": {
    cell: "col-span-2 lg:col-span-4 lg:col-start-9 lg:mt-20",
    frame: "aspect-[4/3] lg:aspect-[4/5]",
    sizes: "(min-width: 1024px) 32vw, 100vw",
  },
  textiles: {
    cell: "col-span-1 lg:col-span-7",
    frame: "aspect-[3/4] lg:aspect-[3/2]",
    sizes: "(min-width: 1024px) 56vw, 50vw",
  },
};

/** Rendered in visual order so numbering, reading order and layout agree. */
const ORDER: CategorySlug[] = ["furniture", "lighting", "textiles", "objects-decor"];

export function CollectionsShowcase() {
  const ordered = ORDER.map(getCategory).filter((category): category is Category => !!category);

  return (
    <section aria-labelledby="collections-title" className="container-page py-20 sm:py-28">
      <SectionHeading
        id="collections-title"
        eyebrow="Collections"
        title={
          <>
            Four ways to <em className="italic">furnish</em> a room
          </>
        }
        description="From the pieces you live on to the objects you live with — each collection is built around natural materials and calm, enduring form."
      />

      <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:mt-16 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-16">
        {ordered.map((category, index) => {
          const { cell, frame, sizes } = layout[category.slug];
          const count = getProductsByCategory(category.slug).length;
          return (
            <li key={category.slug} className={cell}>
              <Link href={`/collections/${category.slug}`} className="group block">
                <div className={`relative overflow-hidden bg-sand ${frame}`}>
                  <FramedImage
                    src={category.image.src}
                    alt={category.image.alt}
                    presentation={presentationFor(category.image.src, "tile")}
                    sizes={sizes}
                    blurDataURL={blurProps(category.image.src).blurDataURL}
                    className="transition-transform duration-[1100ms] ease-[var(--ease-soft)] group-hover:scale-[1.025]"
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-4 border-t border-line pt-4">
                  <div>
                    <p className="eyebrow text-ink-soft">
                      {String(index + 1).padStart(2, "0")} · {pluralize(count, "piece")}
                    </p>
                    <h3 className="mt-2 font-serif text-[1.625rem] leading-tight sm:text-[2rem]">{category.name}</h3>
                    <p className="mt-1 hidden text-sm leading-6 text-ink-soft sm:block">{category.tagline}</p>
                  </div>
                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={1.25}
                    className="mt-1 size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
