import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/product/product-grid";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { buttonStyles } from "@/components/ui/button";
import { sortProducts } from "@/lib/catalog";
import { categories, getCategory } from "@/lib/categories";
import { pluralize } from "@/lib/format";
import { FramedImage } from "@/components/product/framed-image";
import { blurProps, presentationFor } from "@/lib/images";
import { getProductsByCategory, products } from "@/lib/products";

/** Every page is fully static; unknown slugs render (and 404) before any response is sent. */
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return { title: "Collection not found" };
  const url = `/collections/${category.slug}`;
  const title = `${category.name} collection`;
  return {
    title,
    description: category.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} — FORME`,
      description: category.description,
      url,
      images: [{ url: category.image.src, alt: category.image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — FORME`,
      description: category.description,
      images: [category.image.src],
    },
  };
}

export default async function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const items = sortProducts(getProductsByCategory(category.slug), "featured", products);
  const others = categories.filter((other) => other.slug !== category.slug);

  return (
    <>
      <section aria-labelledby="collection-title" className="container-page pt-6 sm:pt-8">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Shop", href: "/shop" }, { label: category.name }]}
        />
        <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-5 lg:pb-4">
            <p className="eyebrow text-ink-soft">Collection · {pluralize(items.length, "piece")}</p>
            <h1 id="collection-title" className="display mt-4 text-[3.25rem] sm:text-[4.5rem] lg:text-[5rem]">
              {category.name}
            </h1>
            <p className="mt-4 font-serif text-xl leading-snug text-ink sm:text-2xl">{category.tagline}</p>
            <p className="mt-5 max-w-md text-[0.9375rem] leading-7 text-ink-soft">{category.description}</p>
            <Link href={`/shop?category=${category.slug}`} className={`${buttonStyles.text} mt-8`}>
              Search &amp; sort in the shop
            </Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-sand lg:col-span-7 lg:aspect-[16/11]">
            <FramedImage
              src={category.image.src}
              alt={category.image.alt}
              presentation={presentationFor(category.image.src, "tile")}
              preload
              sizes="(min-width: 1024px) 56vw, 100vw"
              blurDataURL={blurProps(category.image.src).blurDataURL}
            />
          </div>
        </div>
      </section>

      <section aria-label={`${category.name} pieces`} className="container-page pt-16 pb-20 sm:pt-20 sm:pb-28">
        <ProductGrid products={items} headingLevel="h2" />
      </section>

      <nav aria-labelledby="more-collections" className="border-t border-line bg-paper">
        <div className="container-page py-14 sm:py-20">
          <h2 id="more-collections" className="eyebrow text-ink-soft">
            Explore other collections
          </h2>
          <ul className="mt-6 grid gap-x-8 sm:grid-cols-3">
            {others.map((other) => (
              <li key={other.slug} className="border-t border-line">
                <Link href={`/collections/${other.slug}`} className="group flex items-baseline justify-between py-5">
                  <span className="font-serif text-[1.75rem] leading-tight underline-offset-[6px] group-hover:underline sm:text-[2rem]">
                    {other.name}
                  </span>
                  <span className="text-sm text-ink-soft">{pluralize(getProductsByCategory(other.slug).length, "piece")}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
