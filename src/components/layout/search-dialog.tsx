"use client";

import { ArrowRight, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useMemo, useState } from "react";
import { matchesSearch } from "@/lib/catalog";
import { categories, getCategory } from "@/lib/categories";
import { formatPrice } from "@/lib/format";
import { products } from "@/lib/products";
import { useModalDialog } from "./use-dialog";

const MAX_RESULTS = 6;
const suggestions = ["Oak", "Linen", "Brass", "Stoneware", "Lounge"];

export function SearchDialog() {
  const { dialogRef, open, close } = useModalDialog();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const inputId = useId();
  const resultsId = useId();

  const trimmed = query.trim();
  const results = useMemo(
    () =>
      trimmed
        ? products.filter((product) =>
            matchesSearch(product, trimmed, getCategory(product.category)?.name),
          )
        : [],
    [trimmed],
  );

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    close();
    router.push(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : "/shop");
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-controls="site-search"
        className="inline-flex h-11 items-center gap-2 px-2 text-[0.8125rem] text-ink"
      >
        <Search aria-hidden="true" className="size-[1.125rem]" strokeWidth={1.5} />
        <span className="max-sm:sr-only">Search</span>
      </button>

      <dialog
        id="site-search"
        ref={dialogRef}
        aria-label="Site search"
        className="sheet fixed inset-x-0 top-0 max-h-dvh overflow-y-auto"
      >
        <div className="container-page pt-4 pb-8 sm:pt-6 sm:pb-12">
          <form role="search" onSubmit={submit} className="flex items-center gap-3 border-b border-ink pb-3">
            <Search aria-hidden="true" className="size-5 shrink-0" strokeWidth={1.5} />
            <label htmlFor={inputId} className="sr-only">
              Search products
            </label>
            <input
              id={inputId}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                // type="search" swallows Escape to clear its text; close the dialog instead.
                if (event.key === "Escape") {
                  event.preventDefault();
                  close();
                }
              }}
              placeholder="Search chairs, oak, linen…"
              autoComplete="off"
              data-autofocus
              aria-controls={resultsId}
              className="min-w-0 flex-1 bg-transparent py-2 font-serif text-[1.75rem] leading-tight placeholder:text-taupe focus:outline-none sm:text-[2.25rem]"
            />
            <button
              type="button"
              onClick={close}
              className="inline-flex size-11 shrink-0 items-center justify-center"
            >
              <X aria-hidden="true" className="size-5" strokeWidth={1.5} />
              <span className="sr-only">Close search</span>
            </button>
          </form>

          <div id={resultsId} aria-live="polite" className="pt-6">
            {trimmed ? (
              results.length > 0 ? (
                <>
                  <p className="eyebrow text-ink-soft">
                    {results.length} {results.length === 1 ? "piece" : "pieces"} found
                  </p>
                  <ul className="mt-4 grid gap-x-8 gap-y-1 sm:grid-cols-2">
                    {results.slice(0, MAX_RESULTS).map((product) => (
                      <li key={product.slug}>
                        <Link
                          href={`/shop/${product.slug}`}
                          onClick={close}
                          className="group flex items-center gap-4 py-2"
                        >
                          <span className="relative block size-16 shrink-0 overflow-hidden bg-sand">
                            <Image
                              src={product.images[0].src}
                              alt=""
                              fill
                              sizes="64px"
                              className="object-cover"
                              style={{ objectPosition: product.images[0].focus }}
                            />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-serif text-xl leading-tight underline-offset-4 group-hover:underline">
                              {product.name}
                            </span>
                            <span className="mt-0.5 block text-sm text-ink-soft">
                              {getCategory(product.category)?.name} · {formatPrice(product.price)}
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/shop?q=${encodeURIComponent(trimmed)}`}
                    onClick={close}
                    className="mt-6 inline-flex items-center gap-2 text-sm underline underline-offset-4"
                  >
                    View all results in the shop
                    <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.5} />
                  </Link>
                </>
              ) : (
                <p className="text-ink-soft">
                  Nothing matches “{trimmed}”. Try a material such as oak or linen, or{" "}
                  <Link href="/shop" onClick={close} className="text-ink underline underline-offset-4">
                    browse every piece
                  </Link>
                  .
                </p>
              )
            ) : (
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <p className="eyebrow text-ink-soft">Popular searches</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {suggestions.map((term) => (
                      <li key={term}>
                        <button
                          type="button"
                          onClick={() => setQuery(term)}
                          className="border border-line px-3 py-1.5 text-sm transition-colors hover:border-ink"
                        >
                          {term}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="eyebrow text-ink-soft">Collections</p>
                  <ul className="mt-3 space-y-2">
                    {categories.map((category) => (
                      <li key={category.slug}>
                        <Link
                          href={`/collections/${category.slug}`}
                          onClick={close}
                          className="font-serif text-xl underline-offset-4 hover:underline"
                        >
                          {category.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
