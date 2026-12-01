import type { Metadata } from "next";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { categories } from "@/lib/categories";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="container-page grid min-h-[60vh] place-items-center py-24 text-center">
      <div className="max-w-xl">
        <p className="eyebrow text-ink-soft">Error 404</p>
        <h1 className="display mt-5 text-[3rem] sm:text-[4.5rem]">
          This room is <em className="italic">empty.</em>
        </h1>
        <p className="mt-5 text-[0.9375rem] leading-7 text-ink-soft">
          The page or piece you were looking for has moved or no longer exists. Let us show you
          somewhere else.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/shop" className={buttonStyles.primary}>
            Browse the collection
          </Link>
          <Link href="/" className={buttonStyles.secondary}>
            Return home
          </Link>
        </div>
        <ul className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link href={`/collections/${category.slug}`} className="underline underline-offset-4">
                {category.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
