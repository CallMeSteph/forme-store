import Image from "next/image";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { blurProps } from "@/lib/images";

const images = {
  timber: {
    src: "/images/editorial/lifestyle-timber.jpg",
    alt: "A hallway with a slatted timber ceiling, round mirror, rattan pendant and herringbone floor.",
  },
  living: {
    src: "/images/editorial/lifestyle-living.jpg",
    alt: "An open-plan living space with a long timber-clad wall, pale sofa and floor-to-ceiling glazing.",
  },
  stair: {
    src: "/images/editorial/lifestyle-stair.jpg",
    alt: "A light-filled stairwell with oak treads, black steel balustrade and brass pendant lights.",
  },
};

export function Lifestyle() {
  return (
    <section aria-labelledby="lifestyle-title" className="container-page py-20 sm:py-28 lg:py-36">
      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-8">
        <figure className="col-span-1 lg:col-span-4">
          <div className="relative aspect-[3/4] overflow-hidden bg-sand">
            <Image src={images.timber.src} alt={images.timber.alt} fill sizes="(min-width: 1024px) 31vw, 50vw" {...blurProps(images.timber.src)} className="object-cover object-[50%_40%]" />
          </div>
          <figcaption className="mt-3 text-xs text-ink-soft">Entry, timber and light.</figcaption>
        </figure>

        <figure className="col-span-1 lg:col-span-8 lg:mt-24">
          <div className="relative aspect-[3/4] overflow-hidden bg-sand lg:aspect-[3/2]">
            <Image src={images.living.src} alt={images.living.alt} fill sizes="(min-width: 1024px) 62vw, 50vw" {...blurProps(images.living.src)} className="object-cover object-[60%_50%]" />
          </div>
          <figcaption className="mt-3 text-xs text-ink-soft">Living, with long views.</figcaption>
        </figure>

        <div className="col-span-2 flex flex-col justify-center pt-6 lg:col-span-5 lg:pt-0 lg:pr-10">
          <p className="eyebrow text-ink-soft">At home with FORME</p>
          <h2 id="lifestyle-title" className="display mt-5 text-[2.5rem] text-balance sm:text-[3.25rem]">
            Rooms that <em className="italic">breathe</em>
          </h2>
          <p className="mt-5 max-w-md text-[0.9375rem] leading-7 text-ink-soft">
            We design for the space between things: the light across a floor, the pause between a
            chair and a window. Our pieces are made to leave room for life — and to look better
            the more they are used.
          </p>
          <Link href="/contact" className={`${buttonStyles.text} mt-8 self-start`}>
            Visit the studio
          </Link>
        </div>

        <figure className="col-span-2 sm:col-span-1 sm:col-start-2 lg:col-span-4 lg:col-start-8 lg:mt-12">
          <div className="relative aspect-[4/5] overflow-hidden bg-sand">
            <Image src={images.stair.src} alt={images.stair.alt} fill sizes="(min-width: 1024px) 31vw, (min-width: 640px) 50vw, 100vw" {...blurProps(images.stair.src)} className="object-cover object-[45%_60%]" />
          </div>
          <figcaption className="mt-3 text-xs text-ink-soft">Stair, oak and steel.</figcaption>
        </figure>
      </div>
    </section>
  );
}
