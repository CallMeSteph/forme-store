"use client";

import { Info } from "lucide-react";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { useCart, useIsClient } from "@/lib/cart-store";
import { formatPrice } from "@/lib/format";
import { OrderSummary } from "./order-summary";

export function CheckoutDemo() {
  const isClient = useIsClient();
  const summary = useCart();

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <section aria-labelledby="demo-title" className="lg:col-span-7">
        <div className="border border-ink bg-paper p-6 sm:p-10">
          <p className="eyebrow flex items-center gap-2 text-olive-deep">
            <Info aria-hidden="true" className="size-4" strokeWidth={1.5} />
            Demonstration checkout
          </p>
          <h2 id="demo-title" className="display mt-5 text-[2.25rem] text-balance sm:text-[3rem]">
            Checkout is not enabled for this concept store.
          </h2>
          <div className="mt-6 space-y-4 text-[0.9375rem] leading-7 text-ink-soft">
            <p>
              FORME is a fictional brand built as a frontend portfolio project. There is no payment
              provider connected, so no card details are requested, no payment is taken and no order
              is created or shipped.
            </p>
            <p>
              In a production build, this step would hand the bag to a secure, PCI-compliant checkout
              (for example a hosted payment page) for address, delivery scheduling and payment.
            </p>
          </div>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/cart" className={buttonStyles.primary}>
              Return to bag
            </Link>
            <Link href="/shop" className={buttonStyles.secondary}>
              Continue browsing
            </Link>
          </div>
        </div>
      </section>

      <aside aria-labelledby="checkout-summary" className="lg:col-span-5">
        <div className="bg-paper p-6 sm:p-8">
          <h2 id="checkout-summary" className="font-serif text-[1.75rem] leading-tight">
            Your bag
          </h2>
          {!isClient ? (
            <p role="status" className="mt-6 text-sm text-ink-soft">
              Loading your bag…
            </p>
          ) : summary.items.length === 0 ? (
            <p className="mt-6 text-sm leading-6 text-ink-soft">
              Your bag is empty.{" "}
              <Link href="/shop" className="text-ink underline underline-offset-4">
                Browse the collection
              </Link>
              .
            </p>
          ) : (
            <>
              <ul className="mt-6 space-y-3 border-b border-line pb-6 text-sm">
                {summary.items.map((item) => (
                  <li key={item.slug} className="flex justify-between gap-4">
                    <span>
                      {item.product.name} <span className="text-ink-soft">× {item.quantity}</span>
                    </span>
                    <span className="tabular-nums">{formatPrice(item.lineTotal)}</span>
                  </li>
                ))}
              </ul>
              <OrderSummary summary={summary} />
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
