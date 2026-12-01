import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { principles } from "@/components/home/philosophy";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { buttonStyles } from "@/components/ui/button";
import { blurProps } from "@/lib/images";
import { site } from "@/lib/site";

const description =
  "The story behind FORME — a fictional contemporary furniture brand concept built around natural materials, architectural proportion and pieces made to last.";

export const metadata: Metadata = {
  title: "Our story",
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    title: "Our story — FORME",
    description,
    url: "/about",
    images: [{ url: "/images/editorial/about-architecture.jpg", alt: "A contemporary timber and glass house." }],
  },
  twitter: { title: "Our story — FORME", description, images: ["/images/editorial/about-architecture.jpg"] },
};

const ARCHITECTURE = "/images/editorial/about-architecture.jpg";
const CALM = "/images/editorial/about-calm.jpg";

const materials = [
  { name: "Timber", detail: "FSC-certified oak, ash and elm, oiled rather than sealed so the grain stays tactile." },
  { name: "Stone & clay", detail: "Stoneware and porcelain thrown in small batches; marble and travertine offcuts reused." },
  { name: "Metal", detail: "Spun brass and brushed steel, left unlacquered where possible to patina naturally." },
  { name: "Fibre", detail: "European flax linen, wool and cane — natural, breathable and kind to repair." },
];

const process = [
  { step: "Draw", body: "Every piece begins as a hand drawing on an architectural grid, refined until nothing feels added." },
  { step: "Prototype", body: "Full-scale prototypes are lived with in real rooms for weeks before a design is approved." },
  { step: "Make", body: "Small partner workshops build each piece by hand, in limited runs and to order where possible." },
  { step: "Deliver", body: "Pieces arrive assembled and are placed in the room of your choice, packaging taken away." },
];

export default function AboutPage() {
  return (
    <>
      <section aria-labelledby="about-title" className="container-page pt-8 sm:pt-10">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
        <div className="mt-10 grid gap-8 pb-14 lg:grid-cols-12 lg:pb-20">
          <p className="eyebrow text-ink-soft lg:col-span-3 lg:pt-6">Our story</p>
          <h1 id="about-title" className="display text-[3rem] text-balance sm:text-[4.5rem] lg:col-span-9 lg:text-[5.75rem]">
            Objects for living, shaped by the <em className="italic">architecture</em> around them.
          </h1>
        </div>
      </section>

      <div className="relative aspect-[4/3] w-full bg-sand sm:aspect-[21/9]">
        <Image
          src={ARCHITECTURE}
          alt="A contemporary house of timber cladding, dark steel and glass beneath a wide sky."
          fill
          preload
          sizes="100vw"
          {...blurProps(ARCHITECTURE)}
          className="object-cover object-[50%_60%]"
        />
      </div>

      <section className="container-page py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="display text-[2.25rem] sm:text-[3rem]">A brand imagined from the room outwards.</h2>
          </div>
          <div className="space-y-5 text-[0.9375rem] leading-7 text-ink-soft lg:col-span-6 lg:col-start-7">
            <p>
              FORME is imagined as a small design studio working between architecture and furniture.
              Its starting point is not the object, but the room: the way light enters, how people
              gather, where they pause.
            </p>
            <p>
              From there, each piece is designed to do one thing beautifully and to sit quietly
              alongside everything else — a chair that frames a window, a lamp that warms a corner,
              a vessel that gives a shelf its rhythm.
            </p>
            <p>
              The result is a collection that can be built slowly, piece by piece, and lived with for
              decades.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="principles-title" className="border-y border-line bg-paper">
        <div className="container-page py-20 sm:py-28">
          <p className="eyebrow text-ink-soft">Principles</p>
          <h2 id="principles-title" className="display mt-4 text-[2.25rem] sm:text-[3rem]">
            What we hold to
          </h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {principles.map((principle, index) => (
              <li key={principle.title} className="border-t border-ink pt-6">
                <span aria-hidden="true" className="font-serif text-4xl text-taupe">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-serif text-2xl">{principle.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink-soft">{principle.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="materials" aria-labelledby="materials-title" className="container-page py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="relative aspect-[4/5] overflow-hidden bg-sand lg:col-span-5">
            <Image
              src={CALM}
              alt="A calm corner with a low daybed, knitted throw, slim side table and tall plants on a pale timber floor."
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              {...blurProps(CALM)}
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow text-ink-soft">Materials</p>
            <h2 id="materials-title" className="display mt-4 text-[2.25rem] sm:text-[3rem]">
              Chosen to age, not to wear out.
            </h2>
            <dl className="mt-10 divide-y divide-line border-y border-line">
              {materials.map((material) => (
                <div key={material.name} className="grid gap-2 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <dt className="font-serif text-xl">{material.name}</dt>
                  <dd className="text-sm leading-6 text-ink-soft">{material.detail}</dd>
                </div>
              ))}
            </dl>

            <h3 className="mt-14 eyebrow text-ink-soft">How a piece is made</h3>
            <ol className="mt-6 grid gap-6 sm:grid-cols-2">
              {process.map((item, index) => (
                <li key={item.step}>
                  <p className="font-serif text-xl">
                    <span className="text-taupe">{index + 1}.</span> {item.step}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-ink-soft">{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="project-note" className="bg-sand">
        <div className="container-page grid gap-8 py-16 sm:py-20 lg:grid-cols-12">
          <h2 id="project-note" className="eyebrow text-olive-deep lg:col-span-3 lg:pt-2">
            A note on this project
          </h2>
          <div className="lg:col-span-8">
            <p className="font-serif text-[1.75rem] leading-snug text-balance sm:text-[2.25rem]">
              FORME is a fictional brand. It was designed and built as a portfolio concept to explore
              premium e-commerce design and frontend engineering.
            </p>
            <p className="mt-6 max-w-2xl text-sm leading-6 text-ink-soft">
              The products, prices, studio address and availability are illustrative. The shopping
              bag works on your device, but checkout is a clearly labelled demonstration: no
              payments are taken and no orders are fulfilled. Photography is used courtesy of
              Unsplash contributors. Concept, design and development by{" "}
              <a
                href={site.credit.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline underline-offset-4"
              >
                {site.credit.name}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/shop" className={buttonStyles.primary}>
                Explore the collection
              </Link>
              <a href={site.credit.repository} target="_blank" rel="noopener noreferrer" className={buttonStyles.secondary}>
                View source on GitHub
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
