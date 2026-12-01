"use client";

import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/lib/cart-store";

export function CartLink() {
  const { count } = useCart();
  const label = count === 0 ? "Shopping bag, empty" : `Shopping bag, ${count} ${count === 1 ? "item" : "items"}`;

  return (
    <Link
      href="/cart"
      aria-label={label}
      className="-mr-2 inline-flex h-11 items-center gap-2 px-2 text-[0.8125rem] text-ink"
    >
      <span className="hidden sm:inline">Bag</span>
      <span className="relative inline-flex">
        <ShoppingBag aria-hidden="true" className="size-5 sm:hidden" strokeWidth={1.5} />
        <span
          aria-hidden="true"
          className={`inline-flex min-w-5 items-center justify-center rounded-full px-1.5 text-[0.6875rem] leading-5 tabular-nums transition-colors max-sm:absolute max-sm:-top-2 max-sm:-right-2.5 max-sm:min-w-4 max-sm:px-1 max-sm:text-[0.625rem] max-sm:leading-4 ${
            count > 0 ? "bg-ink text-ivory" : "bg-sand text-ink max-sm:hidden"
          }`}
        >
          {count}
        </span>
      </span>
    </Link>
  );
}
