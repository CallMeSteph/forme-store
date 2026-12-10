import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";

export function AnnouncementBar() {
  return (
    <div className="on-dark bg-ink text-ivory">
      <div className="container-page flex min-h-9 items-center justify-center py-2 text-center text-[0.75rem] leading-5 tracking-[0.04em]">
        <p>
          <span className="sm:hidden">Free delivery over {formatPrice(site.freeDeliveryThreshold)}</span>
          <span className="hidden sm:inline">
            Complimentary delivery on orders over {formatPrice(site.freeDeliveryThreshold)}
          </span>
          <span aria-hidden="true" className="mx-2 text-stone">
            ·
          </span>
          <Link
            href="/shop?sort=newest"
            className="underline decoration-stone/60 underline-offset-4 transition-colors hover:decoration-ivory"
          >
            <span className="sm:hidden">New arrivals</span>
            <span className="hidden sm:inline">Discover new arrivals</span>
          </Link>
        </p>
      </div>
    </div>
  );
}
