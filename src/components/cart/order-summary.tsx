import type { summarize } from "@/lib/cart-store";
import { formatPrice } from "@/lib/format";

type Summary = ReturnType<typeof summarize>;

export function OrderSummary({ summary }: { summary: Summary }) {
  return (
    <dl className="mt-6 space-y-3 text-sm">
      <div className="flex justify-between gap-4">
        <dt className="text-ink-soft">Subtotal</dt>
        <dd className="tabular-nums">{formatPrice(summary.subtotal)}</dd>
      </div>
      <div className="flex justify-between gap-4">
        <dt className="text-ink-soft">Delivery</dt>
        <dd className="tabular-nums">{summary.delivery === 0 ? "Complimentary" : formatPrice(summary.delivery)}</dd>
      </div>
      <div className="flex justify-between gap-4">
        <dt className="text-ink-soft">Taxes</dt>
        <dd className="text-ink-soft">Not calculated in demo</dd>
      </div>
      <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4 text-base">
        <dt className="font-medium">Total</dt>
        <dd className="text-xl font-medium tabular-nums">{formatPrice(summary.total)}</dd>
      </div>
    </dl>
  );
}
