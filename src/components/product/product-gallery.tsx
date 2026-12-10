"use client";

import Image from "next/image";
import { useState } from "react";
import type { MediaFrame } from "@/lib/images";
import { FramedImage } from "./framed-image";

export type GalleryImage = {
  src: string;
  alt: string;
  focus?: string;
  blurDataURL?: string;
  frame: MediaFrame;
};

export function ProductGallery({ images, productName }: { images: GalleryImage[]; productName: string }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = images[activeIndex] ?? images[0];

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (images.length < 2) return;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % images.length);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + images.length) % images.length);
    }
  }

  return (
    <div className="flex flex-col gap-3 sm:gap-4 lg:flex-row-reverse">
      <figure className="relative flex-1">
        <div className="relative aspect-[4/5] overflow-hidden bg-sand">
          {images.map((image, index) => (
            <div
              key={image.src}
              className={`absolute inset-0 transition-opacity duration-500 ease-[var(--ease-soft)] ${
                index === activeIndex ? "opacity-100" : "opacity-0"
              }`}
            >
              <FramedImage
                src={image.src}
                alt={index === activeIndex ? image.alt : ""}
                ariaHidden={index === activeIndex ? undefined : true}
                frame={image.frame}
                preload={index === 0}
                sizes="(min-width: 1024px) 52vw, 100vw"
                focus={image.focus}
                blurDataURL={image.blurDataURL}
              />
            </div>
          ))}
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 ring-1 ring-ink/[0.06] ring-inset" />
        </div>
        {images.length > 1 ? (
          <figcaption className="mt-2 text-xs text-ink-soft tabular-nums" aria-live="polite">
            Image {activeIndex + 1} of {images.length}
            <span className="sr-only">: {active.alt}</span>
          </figcaption>
        ) : null}
      </figure>

      {images.length > 1 ? (
        <div
          role="group"
          aria-label={`${productName} images`}
          onKeyDown={handleKeyDown}
          className="flex gap-2.5 sm:gap-3 lg:w-20 lg:flex-col"
        >
          {images.map((image, index) => {
            const selected = index === activeIndex;
            return (
              <button
                key={image.src}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-pressed={selected}
                aria-label={`Show image ${index + 1} of ${images.length}`}
                className={`relative aspect-[4/5] w-[4.5rem] shrink-0 overflow-hidden bg-sand transition-opacity sm:w-20 ${
                  selected ? "opacity-100 ring-1 ring-ink ring-offset-2 ring-offset-ivory" : "opacity-60 hover:opacity-100"
                }`}
              >
                <Image
                  src={image.src}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover"
                  style={{ objectPosition: image.focus }}
                />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
