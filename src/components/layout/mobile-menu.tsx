"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { primaryNav, site } from "@/lib/site";
import { isActivePath } from "./desktop-nav";
import { useModalDialog } from "./use-dialog";

export function MobileMenu() {
  const { dialogRef, open, close } = useModalDialog();
  const pathname = usePathname();

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-controls="mobile-menu"
        className="-ml-2 inline-flex size-11 items-center justify-center text-ink"
      >
        <Menu aria-hidden="true" className="size-5" strokeWidth={1.5} />
        <span className="sr-only">Open menu</span>
      </button>

      <dialog
        id="mobile-menu"
        ref={dialogRef}
        aria-label="Site menu"
        className="drawer fixed inset-y-0 left-0"
      >
        <div className="flex h-full flex-col">
          <div className="flex h-16 items-center justify-between border-b border-line px-4">
            <span className="font-serif text-[1.375rem] tracking-[var(--tracking-wordmark)]">FORME</span>
            <button
              type="button"
              onClick={close}
              className="-mr-2 inline-flex size-11 items-center justify-center"
              data-autofocus
            >
              <X aria-hidden="true" className="size-5" strokeWidth={1.5} />
              <span className="sr-only">Close menu</span>
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-4 py-6">
            <ul className="space-y-1">
              {primaryNav.map((item) => {
                const active = isActivePath(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-baseline justify-between border-b border-line py-3.5 font-serif text-[1.75rem] leading-tight ${
                        active ? "text-ink" : "text-ink/85"
                      }`}
                    >
                      {item.label}
                      {active ? <span className="eyebrow text-olive-deep">Current</span> : null}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <ul className="mt-8 space-y-3 text-sm">
              <li>
                <Link href="/contact" onClick={close} className="underline-offset-4 hover:underline">
                  Contact &amp; studio visits
                </Link>
              </li>
              <li>
                <Link href="/cart" onClick={close} className="underline-offset-4 hover:underline">
                  Your bag
                </Link>
              </li>
            </ul>
          </nav>

          <p className="border-t border-line px-4 py-5 text-xs leading-5 text-ink-soft">
            {site.name} — {site.descriptor}. A fictional brand presented as a design portfolio concept.
          </p>
        </div>
      </dialog>
    </div>
  );
}
