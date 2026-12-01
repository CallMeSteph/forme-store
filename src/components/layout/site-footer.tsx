import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { footerNav, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="on-dark bg-ink text-ivory">
      <div className="container-page pt-16 pb-10 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div className="max-w-sm">
            <p className="font-serif text-[2rem] leading-none tracking-[var(--tracking-wordmark)]">FORME</p>
            <p className="eyebrow mt-3 text-stone">{site.descriptor}</p>
            <p className="mt-6 text-sm leading-6 text-stone">
              Contemporary furniture, lighting and objects shaped by architecture, natural materials
              and quiet proportion.
            </p>
            <dl className="mt-6 space-y-1 text-sm leading-6 text-stone">
              <div>
                <dt className="sr-only">Delivery</dt>
                <dd>Complimentary delivery over {formatPrice(site.freeDeliveryThreshold)}</dd>
              </div>
              <div>
                <dt className="sr-only">Returns</dt>
                <dd>30-day returns on in-stock pieces</dd>
              </div>
            </dl>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {footerNav.map((group) => (
              <div key={group.title}>
                <h2 className="eyebrow text-stone">{group.title}</h2>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-sm text-ivory/90 underline-offset-4 transition-colors hover:text-ivory hover:underline"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-16 border-t border-ivory/15 pt-8">
          <p className="max-w-3xl text-xs leading-5 text-stone">
            <strong className="font-medium text-ivory">A portfolio concept.</strong> FORME is a
            fictional brand. Products, prices, availability and company details are illustrative,
            no orders are processed and no payments are taken. Photography courtesy of Unsplash
            contributors.
          </p>
          <div className="mt-6 flex flex-col gap-3 text-xs text-stone sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 {site.name}. Concept project.</p>
            <p>
              <a
                href={site.credit.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 transition-colors hover:text-ivory hover:underline"
              >
                {site.credit.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
