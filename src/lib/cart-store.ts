import { useSyncExternalStore } from "react";
import { getProduct, type Product } from "./products";
import { site } from "./site";

/**
 * A tiny external store for the shopping bag, persisted to localStorage.
 * Only slugs and quantities are stored; prices always come from the catalog.
 */

export type CartLine = { slug: string; quantity: number };
export type CartItem = CartLine & { product: Product; lineTotal: number };

const STORAGE_KEY = "forme.cart.v1";
const EMPTY: CartLine[] = [];

let lines: CartLine[] = EMPTY;
let hydrated = false;
const listeners = new Set<() => void>();

function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) return 1;
  return Math.min(site.maxQuantity, Math.max(1, Math.round(quantity)));
}

function sanitize(value: unknown): CartLine[] {
  if (!Array.isArray(value)) return EMPTY;
  const merged = new Map<string, number>();
  for (const entry of value) {
    if (!entry || typeof entry !== "object") continue;
    const { slug, quantity } = entry as Partial<CartLine>;
    if (typeof slug !== "string" || !getProduct(slug)) continue;
    if (typeof quantity !== "number") continue;
    merged.set(slug, clampQuantity((merged.get(slug) ?? 0) + quantity));
  }
  return Array.from(merged, ([slug, quantity]) => ({ slug, quantity }));
}

function readStorage(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? sanitize(JSON.parse(raw)) : EMPTY;
  } catch {
    return EMPTY;
  }
}

function writeStorage(next: CartLine[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage may be unavailable (private mode, quota). The bag still works for this visit.
  }
}

function emit() {
  for (const listener of listeners) listener();
}

function ensureHydrated() {
  if (hydrated || typeof window === "undefined") return;
  hydrated = true;
  lines = readStorage();
}

function setLines(next: CartLine[]) {
  ensureHydrated();
  lines = next;
  writeStorage(next);
  emit();
}

function onStorage(event: StorageEvent) {
  if (event.key !== STORAGE_KEY) return;
  lines = readStorage();
  emit();
}

function subscribe(listener: () => void) {
  ensureHydrated();
  listeners.add(listener);
  if (listeners.size === 1) window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  ensureHydrated();
  return lines;
}

function getServerSnapshot() {
  return EMPTY;
}

export const cart = {
  add(slug: string, quantity = 1) {
    ensureHydrated();
    if (!getProduct(slug)) return;
    const existing = lines.find((line) => line.slug === slug);
    const next = existing
      ? lines.map((line) =>
          line.slug === slug ? { ...line, quantity: clampQuantity(line.quantity + quantity) } : line,
        )
      : [...lines, { slug, quantity: clampQuantity(quantity) }];
    setLines(next);
  },
  setQuantity(slug: string, quantity: number) {
    ensureHydrated();
    setLines(
      lines.map((line) => (line.slug === slug ? { ...line, quantity: clampQuantity(quantity) } : line)),
    );
  },
  remove(slug: string) {
    ensureHydrated();
    setLines(lines.filter((line) => line.slug !== slug));
  },
  clear() {
    setLines(EMPTY);
  },
};

export function getDeliveryCost(subtotal: number): number {
  if (subtotal === 0 || subtotal >= site.freeDeliveryThreshold) return 0;
  return site.standardDelivery;
}

export function summarize(cartLines: CartLine[]) {
  const items: CartItem[] = [];
  for (const line of cartLines) {
    const product = getProduct(line.slug);
    if (!product) continue;
    items.push({ ...line, product, lineTotal: product.price * line.quantity });
  }
  const count = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce((total, item) => total + item.lineTotal, 0);
  const delivery = getDeliveryCost(subtotal);
  return { items, count, subtotal, delivery, total: subtotal + delivery };
}

/** Subscribe to the bag. Renders an empty bag on the server and during hydration. */
export function useCart() {
  const cartLines = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return summarize(cartLines);
}

/** True once the component is running in the browser (after hydration). */
export function useIsClient() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

function noopSubscribe() {
  return () => {};
}
