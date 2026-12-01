"use client";

import { ArrowRight, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { QuantitySelector } from "@/components/product/quantity-selector";
import { buttonStyles } from "@/components/ui/button";
import { cart, useCart, useIsClient } from "@/lib/cart-store";
import { getCategory } from "@/lib/categories";
import { formatPrice } from "@/lib/format";
import { availabilityLabel } from "@/lib/products";
import { site } from "@/lib/site";
import { OrderSummary } from "./order-summary";

export function CartView() {
  const isClient = useIsClient();
  const summary = useCart();
  const { items, count, subtotal } = summary;

  if (!isClient) {
    return (
      <div role="status" className="grid gap-10 lg:grid-cols-12">
        <span className="sr-only">Loading your bag</span>
        <div className="space-y-6 lg:col-span-8" aria-hidden="true">
          {[0, 1].map((key) => (
            <div key={key} className="flex gap-5 border-t border-line pt-6">
              <div className="aspect-[4/5] w-24 animate-pulse bg-sand sm:w-32" />
              <div className="flex-1 space-y-3">
                <div className="h-6 w-1/2 bg-sand" />
                <div className="h-4 w-1/4 bg-sand" />
              </div>
            </div>
          ))}
        </div>
        <div className="h-64 bg-sand lg:col-span-4" aria-hidden="true" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="border border-line bg-paper px-6 py-16 text-center sm:py-24">
        <p className="eyebrow text-ink-soft">Your bag is empty</p>
        <p className="display mx-auto mt-4 max-w-lg text-[2.25rem] text-balance sm:text-[3rem]">
          Nothing here yet — the best rooms are built slowly.
        </p>
        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-ink-soft">
          Pieces you add will be saved on this device, so you can return to them whenever you are ready.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/shop" className={buttonStyles.primary}>
            Continue shopping
          </Link>
          <Link href="/collections/furniture" className={buttonStyles.secondary}>
            Explore furniture
          </Link>
        </div>
      </div>
    );
  }

  const toFreeDelivery = site.freeDeliveryThreshold - subtotal;

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
      <section aria-labelledby="bag-items" className="lg:col-span-8">
        <h2 id="bag-items" className="sr-only">
          Items in your bag
        </h2>
        <p className="text-sm text-ink-soft" aria-live="polite">
          {count} {count === 1 ? "item" : "items"}
          {toFreeDelivery > 0
            ? ` · Add ${formatPrice(toFreeDelivery)} more for complimentary delivery.`
            : " · Your order qualifies for complimentary delivery."}
        </p>

        <ul className="mt-6 border-b border-line">
          {items.map(({ product, quantity, lineTotal }) => {
            const image = product.images[0];
            return (
              <li key={product.slug} className="flex gap-4 border-t border-line py-6 sm:gap-6">
                <Link
                  href={`/shop/${product.slug}`}
                  className="relative block aspect-[4/5] w-24 shrink-0 overflow-hidden bg-sand sm:w-32"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    sizes="128px"
                    className="object-cover"
                    style={{ objectPosition: image.focus }}
                  />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="font-serif text-[1.375rem] leading-tight sm:text-[1.625rem]">
                        <Link href={`/shop/${product.slug}`} className="underline-offset-4 hover:underline">
                          {product.name}
                        </Link>
                      </h3>
                      <p className="mt-1 text-[0.8125rem] text-ink-soft">
                        {getCategory(product.category)?.name} · {formatPrice(product.price)} each
                      </p>
                      <p className="mt-1 text-[0.8125rem] text-ink-soft">
                        {availabilityLabel[product.availability].label}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => cart.remove(product.slug)}
                      className="-mt-2 -mr-2 inline-flex size-10 shrink-0 items-center justify-center text-ink-soft transition-colors hover:text-ink"
                    >
                      <X aria-hidden="true" className="size-4" strokeWidth={1.5} />
                      <span className="sr-only">Remove {product.name} from bag</span>
                    </button>
                  </div>

                  <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4">
                    <QuantitySelector
                      size="sm"
                      value={quantity}
                      label={product.name}
                      onChange={(next) => cart.setQuantity(product.slug, next)}
                    />
                    <p className="text-[0.9375rem] tabular-nums">
                      <span className="sr-only">Item subtotal: </span>
                      {formatPrice(lineTotal)}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <Link href="/shop" className={`${buttonStyles.text} mt-8`}>
          Continue shopping
        </Link>
      </section>

      <aside aria-labelledby="summary-title" className="lg:col-span-4">
        <div className="bg-paper p-6 sm:p-8 lg:sticky lg:top-28">
          <h2 id="summary-title" className="font-serif text-[1.75rem] leading-tight">
            Order summary
          </h2>
          <OrderSummary summary={summary} />
          <Link href="/checkout" className={`${buttonStyles.primary} mt-8 w-full`}>
            Proceed to checkout
            <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.5} />
          </Link>
          <p className="mt-4 text-xs leading-5 text-ink-soft">
            Portfolio demonstration: checkout and payments are not enabled, and no order will be placed.
          </p>
        </div>
      </aside>
    </div>
  );
}
