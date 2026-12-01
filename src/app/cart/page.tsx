import type { Metadata } from "next";
import { CartView } from "@/components/cart/cart-view";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

export const metadata: Metadata = {
  title: "Your bag",
  description: "Review the pieces in your FORME bag.",
  alternates: { canonical: "/cart" },
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <div className="container-page pt-8 pb-24 sm:pt-10">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Bag" }]} />
      <h1 className="display mt-8 mb-10 text-[3.25rem] sm:mt-10 sm:text-[4.5rem]">
        Your <em className="italic">bag</em>
      </h1>
      <CartView />
    </div>
  );
}
