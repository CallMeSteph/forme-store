import Image from "next/image";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { blurProps } from "@/lib/images";

const HERO = "/images/editorial/hero-living.jpg";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="on-dark relative isolate overflow-hidden bg-ink text-ivory">
      <div className="relative h-[min(86svh,58rem)] min-h-[34rem]">
        <Image
          src={HERO}
          alt="A sunlit living room with a long clerestory window, a low grey sofa, timber side tables and a brass arc lamp."
          fill
          preload
          sizes="100vw"
          {...blurProps(HERO)}
          className="-z-10 object-cover object-[58%_50%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(32_32_30/0.78)_0%,rgb(32_32_30/0.35)_42%,rgb(32_32_30/0.05)_70%)] sm:bg-[linear-gradient(to_top,rgb(32_32_30/0.7)_0%,rgb(32_32_30/0.18)_50%,transparent_75%),linear-gradient(to_right,rgb(32_32_30/0.35),transparent_55%)]"
        />

        <div className="container-page flex h-full flex-col justify-end pb-12 sm:pb-16 lg:pb-20">
          <div className="max-w-[54rem]">
            <p className="eyebrow text-ivory/85">Autumn – Winter 2026 Collection</p>
            <h1
              id="hero-title"
              className="display mt-5 text-[3.1rem] leading-[0.98] text-balance sm:text-[4.75rem] lg:text-[6.25rem]"
            >
              Quiet forms for <em className="italic">considered</em> living.
            </h1>
            <p className="mt-6 max-w-md text-[0.9375rem] leading-7 text-ivory/85 sm:text-base">
              Furniture, lighting and objects shaped by architecture and natural materials — designed
              to settle into a home and stay for decades.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/shop" className={buttonStyles.light}>
                Explore the collection
              </Link>
              <Link href="/about" className={buttonStyles.lightOutline}>
                Our philosophy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
