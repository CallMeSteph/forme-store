import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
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
            <div className="mt-8">
              <Link href="/contact#enquiry" className={`${buttonStyles.lightOutline} h-11 px-5`}>
                Contact client care
              </Link>
              <p className="mt-3 text-xs leading-5 text-stone">
                Sizing, materials, delivery — or{" "}
                <Link href="/contact" className="text-ivory/90 underline underline-offset-4 hover:text-ivory">
                  plan a studio visit
                </Link>
                .
              </p>
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {footerNav.map((group) => (
              <div key={group.title}>
                <h2 className="eyebrow text-stone">{group.title}</h2>
                <ul className="mt-3 sm:space-y-0.5">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="inline-flex min-h-10 items-center text-sm text-ivory/90 underline-offset-4 transition-colors hover:text-ivory hover:underline sm:min-h-8"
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

        <div className="mt-16 grid gap-10 border-t border-ivory/15 pt-10 md:grid-cols-2 md:gap-16">
          <section aria-labelledby="footer-concept">
            <h2 id="footer-concept" className="eyebrow text-stone">
              About {site.name}
            </h2>
            <p className="mt-4 max-w-xl text-xs leading-5 text-stone">
              <strong className="font-medium text-ivory">A portfolio concept.</strong> {site.name} is a
              fictional brand. Products, prices, availability and studio details are illustrative, no
              orders are processed and no payments are taken. Photography courtesy of Unsplash
              contributors.
            </p>
          </section>

          <section aria-labelledby="footer-credit" className="md:justify-self-end md:text-right">
            <h2 id="footer-credit" className="eyebrow text-stone">
              Design &amp; development
            </h2>
            <p className="mt-4 font-serif text-2xl leading-none">{site.credit.name}</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm md:justify-end">
              <li>
                <a
                  href={site.credit.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1 text-ivory/90 underline-offset-4 transition-colors hover:text-ivory hover:underline"
                >
                  Portfolio
                  <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a
                  href={site.credit.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1 text-ivory/90 underline-offset-4 transition-colors hover:text-ivory hover:underline"
                >
                  Source on GitHub
                  <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </section>
        </div>

        <p className="mt-10 border-t border-ivory/10 pt-6 text-xs text-stone">
          © 2026 {site.name}. Concept project — {site.credit.label}
        </p>
      </div>
    </footer>
  );
}
