import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";

export function AnnouncementBar() {
  return (
    <div className="on-dark bg-ink text-ivory">
      <div className="container-page flex min-h-9 items-center justify-center py-2 text-center text-[0.75rem] leading-5 tracking-[0.04em]">
        <p>
          Complimentary delivery on orders over {formatPrice(site.freeDeliveryThreshold)}
          <span aria-hidden="true" className="mx-2 text-stone">
            ·
          </span>
          <Link
            href="/shop?sort=newest"
            className="underline decoration-stone/60 underline-offset-4 transition-colors hover:decoration-ivory"
          >
            Discover new arrivals
          </Link>
        </p>
      </div>
    </div>
  );
}
