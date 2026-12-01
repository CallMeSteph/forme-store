import Image from "next/image";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { blurProps } from "@/lib/images";

const IMAGE = "/images/editorial/philosophy-console.jpg";

export const principles = [
  {
    title: "Material honesty",
    body: "Solid timbers, natural fibres, stone and stoneware — left to show their grain, weight and texture rather than hidden behind finishes.",
  },
  {
    title: "Architectural proportion",
    body: "Every piece is drawn on a grid and tested at full scale in real rooms, so it sits calmly in a space instead of competing with it.",
  },
  {
    title: "Made to last",
    body: "Repairable construction, replaceable parts and finishes that patina. We would rather you keep one piece for thirty years than replace three.",
  },
];

export function Philosophy() {
  return (
    <section aria-labelledby="philosophy-title" className="container-page py-20 sm:py-28 lg:py-36">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="self-start lg:sticky lg:top-32 lg:col-span-6">
          <p className="eyebrow text-ink-soft">The FORME philosophy</p>
          <h2 id="philosophy-title" className="display mt-5 text-[2.25rem] text-balance sm:text-[3.25rem] lg:text-[3.75rem]">
            Fewer things, made with more care — <em className="italic text-olive-deep">objects that earn their place</em>{" "}
            in a home.
          </h2>
          <Link href="/about" className={`${buttonStyles.secondary} mt-10`}>
            Read our story
          </Link>
        </div>

        <div className="lg:col-span-5 lg:col-start-8 lg:pt-3">
          <figure>
            <div className="relative aspect-[3/2] overflow-hidden bg-sand">
              <Image
                src={IMAGE}
                alt="A solid timber console with a woven runner and a single potted plant against a pale wall."
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                {...blurProps(IMAGE)}
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs text-ink-soft">Solid oak, joined by hand. Detail from the studio.</figcaption>
          </figure>

          <ol className="mt-10 space-y-7">
            {principles.map((principle, index) => (
              <li key={principle.title} className="grid grid-cols-[2.5rem_1fr] border-t border-line pt-5">
                <span className="font-serif text-lg text-taupe" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[0.9375rem] font-medium">{principle.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink-soft">{principle.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
