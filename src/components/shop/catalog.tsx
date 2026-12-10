"use client";

import { ChevronDown, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useState, type ReactNode } from "react";
import {
  catalogQueryToSearch,
  matchesSearch,
  parseCatalogQuery,
  sortOptions,
  sortProducts,
  type CatalogQuery,
  type SortValue,
} from "@/lib/catalog";
import { categories, getCategory, type CategorySlug } from "@/lib/categories";
import { products } from "@/lib/products";

type Props = {
  /** Product cards pre-rendered on the server, keyed by slug. */
  cards: Record<string, ReactNode>;
};

const SEARCH_DEBOUNCE_MS = 250;

export function Catalog({ cards }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlQuery = useMemo(() => parseCatalogQuery(new URLSearchParams(searchParams.toString())), [searchParams]);

  // Local search text so typing stays instant; the URL is updated after a short pause.
  const [text, setText] = useState(urlQuery.q);
  const [syncedQ, setSyncedQ] = useState(urlQuery.q);
  if (urlQuery.q !== syncedQ) {
    setSyncedQ(urlQuery.q);
    if (urlQuery.q !== text.trim()) setText(urlQuery.q);
  }

  const searchId = useId();
  const sortId = useId();
  const resultsId = useId();

  function hrefFor(next: Partial<CatalogQuery>) {
    return `${pathname}${catalogQueryToSearch({ ...urlQuery, q: text, ...next })}`;
  }

  function navigate(next: Partial<CatalogQuery>) {
    router.replace(hrefFor(next), { scroll: false });
  }

  useEffect(() => {
    const trimmed = text.trim();
    if (trimmed === urlQuery.q) return;
    const timer = window.setTimeout(() => {
      router.replace(`${pathname}${catalogQueryToSearch({ ...urlQuery, q: trimmed })}`, { scroll: false });
    }, SEARCH_DEBOUNCE_MS);
    return () => window.clearTimeout(timer);
  }, [text, urlQuery, pathname, router]);

  const query: CatalogQuery = { ...urlQuery, q: text };

  const searchMatches = useMemo(
    () => products.filter((product) => matchesSearch(product, text, getCategory(product.category)?.name)),
    [text],
  );

  const visible = useMemo(() => {
    const inCategory = query.category
      ? searchMatches.filter((product) => product.category === query.category)
      : searchMatches;
    return sortProducts(inCategory, query.sort, products);
  }, [searchMatches, query.category, query.sort]);

  const countFor = (slug: CategorySlug | null) =>
    slug ? searchMatches.filter((product) => product.category === slug).length : searchMatches.length;

  const activeCategory = query.category ? getCategory(query.category) : undefined;
  const hasFilters = !!query.category || !!text.trim();

  function clearAll() {
    setText("");
    router.replace(`${pathname}${catalogQueryToSearch({ category: null, q: "", sort: query.sort })}`, {
      scroll: false,
    });
  }

  return (
    <div>
      {/* Controls */}
      <div className="sticky top-16 z-20 -mx-4 border-y border-line bg-ivory/95 px-4 backdrop-blur-md sm:-mx-8 sm:px-8 lg:top-[4.5rem] lg:-mx-12 lg:px-12">
        <div className="flex flex-col gap-2.5 py-2.5 sm:gap-3 sm:py-3 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <nav
            aria-label="Filter by category"
            className="-mx-4 overflow-x-auto overscroll-x-contain px-4 [scrollbar-width:none] [mask-image:linear-gradient(to_right,transparent,#000_1rem,#000_calc(100%-2.5rem),transparent)] sm:-mx-1 sm:px-1 lg:[mask-image:none] [&::-webkit-scrollbar]:hidden"
          >
            <ul className="flex min-w-max items-center gap-1 pr-6 lg:pr-0">
              {[{ slug: null, name: "All" } as const, ...categories].map((category) => {
                const active = query.category === category.slug;
                return (
                  <li key={category.slug ?? "all"}>
                    <Link
                      href={hrefFor({ category: category.slug })}
                      scroll={false}
                      replace
                      aria-current={active ? "true" : undefined}
                      className={`inline-flex h-11 items-center gap-1.5 px-3.5 text-[0.8125rem] transition-colors lg:h-9 lg:px-3 ${
                        active ? "bg-ink text-ivory" : "text-ink hover:bg-sand"
                      }`}
                    >
                      {category.name}
                      <span className={`text-[0.6875rem] tabular-nums ${active ? "text-stone" : "text-ink-soft"}`}>
                        {countFor(category.slug)}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <div className="relative min-w-0 flex-1 lg:w-64 lg:flex-none">
              <label htmlFor={searchId} className="sr-only">
                Search the collection
              </label>
              <Search
                aria-hidden="true"
                strokeWidth={1.5}
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-soft"
              />
              <input
                id={searchId}
                type="search"
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder="Search pieces"
                autoComplete="off"
                aria-controls={resultsId}
                className="h-11 w-full border border-line bg-paper pr-3 pl-9 text-base sm:text-sm lg:h-10 placeholder:text-ink-soft/80 focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              />
            </div>
            <div className="relative shrink-0">
              <label htmlFor={sortId} className="sr-only">
                Sort by
              </label>
              <select
                id={sortId}
                value={query.sort}
                onChange={(event) => navigate({ sort: event.target.value as SortValue })}
                className="h-11 w-[9.5rem] appearance-none truncate border border-line bg-paper pr-9 pl-3 text-base sm:w-auto sm:text-sm lg:h-10 focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                strokeWidth={1.5}
                className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Status + active filters */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 pt-6 pb-8">
        <p id={resultsId} aria-live="polite" className="text-sm text-ink-soft">
          <span className="text-ink tabular-nums">{visible.length}</span> {visible.length === 1 ? "piece" : "pieces"}
          {activeCategory ? ` in ${activeCategory.name}` : ""}
          {text.trim() ? ` matching “${text.trim()}”` : ""}
        </p>
        {hasFilters ? (
          <ul className="flex flex-wrap items-center gap-2" aria-label="Active filters">
            {activeCategory ? (
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ category: null })}
                  className="inline-flex h-10 items-center gap-1.5 border border-ink/20 bg-paper px-3 text-xs transition-colors hover:border-ink sm:h-8 sm:px-2.5"
                >
                  {activeCategory.name}
                  <X aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
                  <span className="sr-only">Remove category filter</span>
                </button>
              </li>
            ) : null}
            {text.trim() ? (
              <li>
                <button
                  type="button"
                  onClick={() => setText("")}
                  className="inline-flex h-10 items-center gap-1.5 border border-ink/20 bg-paper px-3 text-xs transition-colors hover:border-ink sm:h-8 sm:px-2.5"
                >
                  “{text.trim()}”
                  <X aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
                  <span className="sr-only">Clear search</span>
                </button>
              </li>
            ) : null}
            <li>
              <button type="button" onClick={clearAll} className="inline-flex h-10 items-center px-1 text-xs underline underline-offset-4 sm:h-8">
                Clear all
              </button>
            </li>
          </ul>
        ) : null}
      </div>

      {visible.length > 0 ? (
        <ul className="grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3 lg:gap-y-14 xl:grid-cols-4">
          {visible.map((product) => (
            <li key={product.slug}>{cards[product.slug]}</li>
          ))}
        </ul>
      ) : (
        <div className="border border-line bg-paper px-6 py-16 text-center sm:py-24">
          <p className="eyebrow text-ink-soft">No pieces found</p>
          <p className="display mx-auto mt-4 max-w-lg text-[2rem] text-balance sm:text-[2.5rem]">
            Nothing matches that combination — yet.
          </p>
          <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-ink-soft">
            Try a broader term such as a material (oak, linen, brass) or remove a filter to see more
            of the collection.
          </p>
          <button
            type="button"
            onClick={clearAll}
            className="mt-8 inline-flex h-12 items-center bg-ink px-7 text-[0.8125rem] font-medium tracking-[0.06em] text-ivory uppercase transition-colors hover:bg-[#3a3935]"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
