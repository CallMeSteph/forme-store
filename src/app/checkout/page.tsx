import type { Metadata } from "next";
import { CheckoutDemo } from "@/components/cart/checkout-demo";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

export const metadata: Metadata = {
  title: "Checkout (demonstration)",
  description: "Checkout and payment processing are not enabled in this portfolio concept store.",
  alternates: { canonical: "/checkout" },
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <div className="container-page pt-8 pb-24 sm:pt-10">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Bag", href: "/cart" }, { label: "Checkout" }]} />
      <h1 className="display mt-8 mb-10 text-[3.25rem] sm:mt-10 sm:text-[4.5rem]">Checkout</h1>
      <CheckoutDemo />
    </div>
  );
}
