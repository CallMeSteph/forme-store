import { ArrowUpRight, Clock, Mail, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/contact/contact-form";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { formatPrice } from "@/lib/format";
import { blurProps } from "@/lib/images";
import { site } from "@/lib/site";

const description =
  "Contact the FORME studio, plan a visit, or read about delivery and returns. A fictional brand concept — forms on this page are demonstrations.";

export const metadata: Metadata = {
  title: "Contact & client care",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact & client care — FORME", description, url: "/contact" },
  twitter: { title: "Contact & client care — FORME", description },
};

const IMAGE = "/images/editorial/contact-dusk.jpg";

const faqs = [
  {
    q: "How much does delivery cost?",
    a: `Delivery is complimentary on orders over ${formatPrice(site.freeDeliveryThreshold)}. Below that, a flat ${formatPrice(site.standardDelivery)} covers white-glove delivery within the contiguous United States.`,
  },
  {
    q: "When will my order arrive?",
    a: "In-stock pieces ship in 3–5 business days. Made-to-order pieces are crafted for you and ship in 6–8 weeks; we confirm a delivery window by email before dispatch.",
  },
  {
    q: "What is the returns policy?",
    a: "In-stock pieces can be returned within 30 days in their original condition. Made-to-order pieces are final sale, though we will always repair manufacturing faults.",
  },
  {
    q: "Do you offer a guarantee?",
    a: "Furniture carries a five-year structural guarantee. Lighting and objects carry a two-year guarantee against manufacturing defects.",
  },
];

export default function ContactPage() {
  return (
    <>
      <div className="container-page pt-8 sm:pt-10">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
        <div className="mt-10 grid gap-8 pb-14 lg:grid-cols-12 lg:items-end">
          <h1 className="display text-[3.25rem] sm:text-[4.5rem] lg:col-span-7 lg:text-[5.5rem]">
            Visit, write, <em className="italic">ask.</em>
          </h1>
          <p className="max-w-md text-[0.9375rem] leading-7 text-ink-soft lg:col-span-5 lg:justify-self-end">
            Our client care team can help with sizing, materials, delivery and anything in between.
            Studio details below are illustrative for this concept brand.
          </p>
        </div>
      </div>

      <div className="relative aspect-[16/10] bg-sand sm:aspect-[21/8]">
        <Image
          src={IMAGE}
          alt="A modern timber and glass house glowing at dusk beneath a large old tree."
          fill
          preload
          sizes="100vw"
          {...blurProps(IMAGE)}
          className="object-cover object-[50%_55%]"
        />
      </div>

      <div className="container-page grid gap-16 py-20 sm:py-24 lg:grid-cols-12">
        <section aria-labelledby="studio-title" className="lg:col-span-4">
          <h2 id="studio-title" className="font-serif text-[2rem] leading-tight">
            The studio
          </h2>
          <ul className="mt-8 space-y-7 text-sm leading-6">
            <li className="flex gap-4">
              <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} />
              <div>
                <p className="eyebrow text-ink-soft">Address (fictional)</p>
                <address className="mt-1 not-italic">
                  {site.contact.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            </li>
            <li className="flex gap-4">
              <Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} />
              <div>
                <p className="eyebrow text-ink-soft">Opening hours</p>
                <dl className="mt-1">
                  {site.contact.hours.map((entry) => (
                    <div key={entry.days} className="flex gap-3">
                      <dt>{entry.days}</dt>
                      <dd className="text-ink-soft">{entry.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </li>
            <li className="flex gap-4">
              <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} />
              <div>
                <p className="eyebrow text-ink-soft">Email &amp; phone</p>
                <p className="mt-1">{site.contact.email}</p>
                <p>{site.contact.phone}</p>
                <p className="mt-1 text-xs text-ink-soft">Example contact details — not monitored.</p>
              </div>
            </li>
          </ul>

          <aside
            aria-labelledby="project-contact"
            className="mt-12 border-t border-line pt-8 text-sm leading-6"
          >
            <h3 id="project-contact" className="eyebrow text-ink-soft">
              About this website
            </h3>
            <p className="mt-3 text-ink-soft">
              {site.name} and its studio details are a fictional concept. The website itself was
              designed and built by{" "}
              <span className="text-ink">{site.credit.name}</span> — for professional enquiries
              about the project, please use the portfolio.
            </p>
            <a
              href={site.credit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-10 items-center gap-1.5 font-medium underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
            >
              Visit the {site.credit.name} portfolio
              <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </aside>
        </section>

        <section id="enquiry" aria-labelledby="enquiry-title" className="lg:col-span-7 lg:col-start-6">
          <h2 id="enquiry-title" className="font-serif text-[2rem] leading-tight">
            Send an enquiry
          </h2>
          <p className="mt-3 mb-8 text-sm leading-6 text-ink-soft">
            We usually reply within one business day.
          </p>
          <ContactForm />
        </section>
      </div>

      <section id="delivery" aria-labelledby="delivery-title" className="border-t border-line bg-paper">
        <div className="container-page grid gap-10 py-20 sm:py-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-ink-soft">Client care</p>
            <h2 id="delivery-title" className="display mt-4 text-[2.25rem] sm:text-[3rem]">
              Delivery &amp; returns
            </h2>
          </div>
          <div className="divide-y divide-line border-y border-line lg:col-span-7 lg:col-start-6">
            {faqs.map((faq, index) => (
              <details key={faq.q} className="group" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 min-h-14 py-5 font-serif text-[1.1875rem] leading-snug sm:text-xl">
                  {faq.q}
                  <span
                    aria-hidden="true"
                    className="text-2xl leading-none text-ink-soft transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-6 text-sm leading-6 text-ink-soft">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
