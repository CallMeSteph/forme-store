"use client";

import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { buttonStyles } from "@/components/ui/button";
import { cart, useCart, useIsClient } from "@/lib/cart-store";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";
import { QuantitySelector } from "./quantity-selector";

type Props = { slug: string; name: string; price: number };

export function AddToCart({ slug, name, price }: Props) {
  const [quantity, setQuantity] = useState(1);
  const [confirmation, setConfirmation] = useState<{ quantity: number; id: number } | null>(null);
  const { items } = useCart();
  const isClient = useIsClient();

  const inBag = items.find((item) => item.slug === slug)?.quantity ?? 0;
  const remaining = site.maxQuantity - inBag;
  const atLimit = remaining <= 0;
  const selected = Math.min(quantity, Math.max(1, remaining));

  useEffect(() => {
    if (!confirmation) return;
    const timer = window.setTimeout(() => setConfirmation(null), 6000);
    return () => window.clearTimeout(timer);
  }, [confirmation]);

  function handleAdd() {
    const amount = Math.min(selected, remaining);
    if (amount <= 0) return;
    cart.add(slug, amount);
    setConfirmation({ quantity: amount, id: Date.now() });
    setQuantity(1);
  }

  return (
    <div>
      <div className="flex gap-3">
        <QuantitySelector value={selected} onChange={setQuantity} label={name} max={Math.max(1, remaining)} />
        <button
          type="button"
          onClick={handleAdd}
          disabled={!isClient || atLimit}
          className={`${buttonStyles.primary} flex-1`}
        >
          {confirmation ? (
            <>
              <Check aria-hidden="true" className="size-4" strokeWidth={2} />
              Added to bag
            </>
          ) : (
            <>Add to bag · {formatPrice(price * selected)}</>
          )}
        </button>
      </div>

      <div aria-live="polite" className="min-h-6">
        {confirmation ? (
          <p key={confirmation.id} className="animate-rise-in mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            <span>
              {confirmation.quantity} × {name} added. Your bag now holds {inBag} of this piece.
            </span>
            <Link href="/cart" className="inline-flex items-center gap-1 font-medium underline underline-offset-4">
              View bag
              <ArrowRight aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
            </Link>
          </p>
        ) : atLimit ? (
          <p className="mt-4 text-sm text-ink-soft">
            You have the maximum of {site.maxQuantity} in your bag.{" "}
            <Link href="/cart" className="underline underline-offset-4">
              Review bag
            </Link>
          </p>
        ) : inBag > 0 ? (
          <p className="mt-4 text-sm text-ink-soft">
            {inBag} already in your bag.{" "}
            <Link href="/cart" className="underline underline-offset-4">
              View bag
            </Link>
          </p>
        ) : null}
      </div>
    </div>
  );
}
