import { ArrowRight, MessageCircle, Plus, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/product/add-to-cart";
import { ProductCard } from "@/components/product/product-card";
import { ProductGallery } from "@/components/product/product-gallery";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { buttonStyles } from "@/components/ui/button";
import { getCategory } from "@/lib/categories";
import { formatPrice } from "@/lib/format";
import { blurProps, frameFor } from "@/lib/images";
import { availabilityLabel, getProduct, getRelatedProducts, products } from "@/lib/products";
import { site } from "@/lib/site";

/** Every page is fully static; unknown slugs render (and 404) before any response is sent. */
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Piece not found" };

  const title = `${product.name} — ${formatPrice(product.price)}`;
  const url = `/shop/${product.slug}`;
  const image = { url: product.images[0].src, alt: product.images[0].alt };
  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: url },
    openGraph: { type: "website", title, description: product.shortDescription, url, images: [image] },
    twitter: { card: "summary_large_image", title, description: product.shortDescription, images: [image.url] },
  };
}

const dotColor = {
  "in-stock": "bg-olive",
  "low-stock": "bg-[#b07a3c]",
  "made-to-order": "bg-taupe",
} as const;

export default async function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = getRelatedProducts(product);
  const availability = availabilityLabel[product.availability];
  const gallery = product.images.map((image) => ({
    ...image,
    blurDataURL: blurProps(image.src).blurDataURL,
    // Wide shots and small detail sources are mounted on a matching mat rather than cropped or upscaled.
    frame: frameFor(image.src, { minSourceWidth: 640, maxWidthPct: 92 }),
  }));

  return (
    <>
      <div className="container-page pt-6 pb-16 sm:pt-8 lg:pb-24">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
            ...(category ? [{ label: category.name, href: `/collections/${category.slug}` }] : []),
            { label: product.name },
          ]}
        />

        <div className="mt-6 grid gap-10 sm:mt-8 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          <div className="lg:col-span-7">
            <ProductGallery images={gallery} productName={product.name} />
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              {category ? (
                <Link
                  href={`/collections/${category.slug}`}
                  className="eyebrow text-ink-soft underline-offset-4 hover:text-ink hover:underline"
                >
                  {category.name}
                </Link>
              ) : null}
              <h1 className="display mt-3 text-[2.75rem] text-balance sm:text-[3.5rem]">{product.name}</h1>
              <p className="mt-4 text-xl tabular-nums">{formatPrice(product.price)}</p>
              <p className="mt-6 text-[0.9375rem] leading-7 text-ink-soft">{product.shortDescription}</p>

              <dl className="mt-8 grid grid-cols-[7rem_1fr] gap-y-3 border-t border-line pt-6 text-sm">
                <dt className="text-ink-soft">Material</dt>
                <dd>{product.material}</dd>
                <dt className="text-ink-soft">Dimensions</dt>
                <dd>{product.dimensions}</dd>
                <dt className="text-ink-soft">Availability</dt>
                <dd>
                  <span className="flex items-center gap-2 font-medium">
                    <span aria-hidden="true" className={`size-1.5 rounded-full ${dotColor[product.availability]}`} />
                    {availability.label}
                  </span>
                  <span className="mt-0.5 block text-ink-soft">{availability.detail}</span>
                </dd>
              </dl>

              <div className="mt-8">
                <AddToCart slug={product.slug} name={product.name} price={product.price} />
              </div>

              <ul className="mt-8 grid gap-3 border-y border-line py-6 text-sm text-ink-soft">
                <li className="flex items-center gap-3">
                  <Truck aria-hidden="true" className="size-4 shrink-0 text-ink" strokeWidth={1.5} />
                  Complimentary delivery on orders over {formatPrice(site.freeDeliveryThreshold)}
                </li>
                <li className="flex items-center gap-3">
                  <RotateCcw aria-hidden="true" className="size-4 shrink-0 text-ink" strokeWidth={1.5} />
                  30-day returns on in-stock pieces
                </li>
                <li className="flex items-center gap-3">
                  <ShieldCheck aria-hidden="true" className="size-4 shrink-0 text-ink" strokeWidth={1.5} />
                  Five-year structural guarantee on furniture
                </li>
              </ul>

              <div className="divide-y divide-line border-b border-line">
                <Disclosure title="Description" defaultOpen>
                  {product.description.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </Disclosure>
                <Disclosure title="Specifications">
                  <dl className="grid grid-cols-[8rem_1fr] gap-y-2.5">
                    {product.specifications.map((spec) => (
                      <div key={spec.label} className="contents">
                        <dt className="text-ink-soft">{spec.label}</dt>
                        <dd className="text-ink">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </Disclosure>
                <Disclosure title="Delivery & care">
                  <p>
                    In-stock pieces ship within 3–5 business days; made-to-order pieces are crafted
                    for you and ship in 6–8 weeks. Large furniture is delivered by a two-person team
                    to the room of your choice.
                  </p>
                  <p>
                    Natural materials age gracefully. Dust with a soft, dry cloth, keep away from
                    prolonged direct heat and treat spills promptly.{" "}
                    <Link href="/contact#delivery" className="text-ink underline underline-offset-4">
                      Delivery &amp; returns details
                    </Link>
                  </p>
                </Disclosure>
              </div>

              <div className="mt-8 flex items-start gap-4 bg-paper p-5 ring-1 ring-line ring-inset">
                <MessageCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} />
                <div className="text-sm leading-6">
                  <p className="font-medium">Questions about this piece?</p>
                  <p className="text-ink-soft">
                    Sizing, materials or delivery — client care can help before you decide.
                  </p>
                  <Link
                    href="/contact#enquiry"
                    className="mt-2 inline-flex min-h-10 items-center gap-1.5 font-medium underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
                  >
                    Ask client care
                    <ArrowRight aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 ? (
        <section aria-labelledby="related-title" className="border-t border-line bg-paper">
          <div className="container-page py-16 sm:py-24">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-ink-soft">Pairs well with</p>
                <h2 id="related-title" className="display mt-3 text-[2.25rem] sm:text-[3rem]">
                  You may also like
                </h2>
              </div>
              {category ? (
                <Link href={`/collections/${category.slug}`} className={buttonStyles.text}>
                  More {category.shortName.toLowerCase()}
                </Link>
              ) : null}
            </div>
            <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
              {related.map((item) => (
                <li key={item.slug}>
                  <ProductCard product={item} sizes="(min-width: 1024px) 23vw, 48vw" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  );
}

function Disclosure({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details className="group" open={defaultOpen}>
      <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-sm font-medium">
        {title}
        <Plus
          aria-hidden="true"
          strokeWidth={1.5}
          className="size-4 transition-transform duration-300 group-open:rotate-45"
        />
      </summary>
      <div className="space-y-3 pb-5 text-sm leading-6 text-ink-soft">{children}</div>
    </details>
  );
}
