import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { getCategory } from "@/lib/categories";
import { formatPrice } from "@/lib/format";
import { blurProps } from "@/lib/images";
import { getProduct, type Product } from "@/lib/products";

const IMAGE = "/images/editorial/feature-window.jpg";
const EDIT = ["cove-lounge-sofa", "trio-table-lamp", "soft-form-cushion", "atlas-wool-rug"];

export function CuratedEdit() {
  const pieces = EDIT.map(getProduct).filter((product): product is Product => !!product);
  const total = pieces.reduce((sum, product) => sum + product.price, 0);

  return (
    <section aria-labelledby="edit-title" className="bg-sand">
      <div className="grid lg:grid-cols-12">
        <div className="relative aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:min-h-[44rem]">
          <Image
            src={IMAGE}
            alt="A soft linen sofa with textured cushions beside tall windows, a ceramic vase and a palm in late afternoon light."
            fill
            sizes="(min-width: 1024px) 58vw, 100vw"
            {...blurProps(IMAGE)}
            className="object-cover"
          />
        </div>

        <div className="container-page flex flex-col justify-center py-14 sm:py-20 lg:col-span-5 lg:px-14 xl:px-20">
          <p className="eyebrow text-olive-deep">Curated edit · No. 04</p>
          <h2 id="edit-title" className="display mt-4 text-[2.5rem] sm:text-[3.5rem]">
            The Quiet Room
          </h2>
          <p className="mt-5 max-w-md text-[0.9375rem] leading-7 text-ink-soft">
            Low seating, warm light and layered natural textiles — four pieces chosen together for
            long evenings and slow weekends.
          </p>

          <ul className="mt-9 divide-y divide-ink/10 border-y border-ink/10">
            {pieces.map((product) => (
              <li key={product.slug}>
                <Link href={`/shop/${product.slug}`} className="group flex items-center gap-4 py-3.5">
                  <span className="relative block size-16 shrink-0 overflow-hidden bg-ivory">
                    <Image
                      src={product.images[0].src}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-cover"
                      style={{ objectPosition: product.images[0].focus }}
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-serif text-xl leading-tight">{product.name}</span>
                    <span className="block text-xs text-ink-soft">{getCategory(product.category)?.name}</span>
                  </span>
                  <span className="text-sm tabular-nums">{formatPrice(product.price)}</span>
                  <ArrowRight
                    aria-hidden="true"
                    strokeWidth={1.25}
                    className="size-4 shrink-0 transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-ink-soft">
            The complete edit: {formatPrice(total)} · Delivered together, complimentary.
          </p>

          <Link href="/shop" className={`${buttonStyles.primary} mt-9 self-start`}>
            Explore every piece
          </Link>
        </div>
      </div>
    </section>
  );
}
