import { isCategorySlug, type CategorySlug } from "./categories";
import type { Product } from "./products";

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
] as const;

export type SortValue = (typeof sortOptions)[number]["value"];

export type CatalogQuery = {
  category: CategorySlug | null;
  q: string;
  sort: SortValue;
};

export function isSortValue(value: string | null | undefined): value is SortValue {
  return sortOptions.some((option) => option.value === value);
}

export function parseCatalogQuery(params: URLSearchParams): CatalogQuery {
  const category = params.get("category");
  const sort = params.get("sort");
  return {
    category: isCategorySlug(category) ? category : null,
    q: (params.get("q") ?? "").slice(0, 80),
    sort: isSortValue(sort) ? sort : "featured",
  };
}

export function catalogQueryToSearch(query: CatalogQuery): string {
  const params = new URLSearchParams();
  if (query.category) params.set("category", query.category);
  if (query.q.trim()) params.set("q", query.q.trim());
  if (query.sort !== "featured") params.set("sort", query.sort);
  const search = params.toString();
  return search ? `?${search}` : "";
}

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

/** Matches every word of the query against name, category, material and descriptions. */
export function matchesSearch(product: Product, query: string, categoryName = ""): boolean {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return true;
  const haystack = normalize(
    [product.name, categoryName, product.category, product.material, product.shortDescription]
      .join(" "),
  );
  return terms.every((term) => haystack.includes(term));
}

export function sortProducts(list: Product[], sort: SortValue, originalOrder: Product[]): Product[] {
  const sorted = [...list];
  switch (sort) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "newest":
      return sorted.sort((a, b) => b.addedAt.localeCompare(a.addedAt));
    case "featured":
    default:
      return sorted.sort(
        (a, b) =>
          Number(b.featured) - Number(a.featured) ||
          originalOrder.indexOf(a) - originalOrder.indexOf(b),
      );
  }
}
