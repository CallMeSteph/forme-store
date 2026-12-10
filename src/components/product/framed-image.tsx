import Image from "next/image";
import type { MediaFrame } from "@/lib/images";

type Props = {
  src: string;
  alt: string;
  frame: MediaFrame;
  sizes: string;
  preload?: boolean;
  focus?: string;
  blurDataURL?: string;
  /** Extra classes for the moving element (the photo, or the mounted print in mat mode). */
  className?: string;
  ariaHidden?: boolean;
};

/**
 * Renders a product photo inside a positioned frame (the parent must be `relative`).
 * Pure and hook-free, so it works in both server and client components.
 */
export function FramedImage({ src, alt, frame, sizes, preload, focus, blurDataURL, className = "", ariaHidden }: Props) {
  const placeholder = blurDataURL ? ({ placeholder: "blur", blurDataURL } as const) : {};

  if (frame.mode === "cover") {
    return (
      <Image
        src={src}
        alt={alt}
        aria-hidden={ariaHidden}
        fill
        sizes={sizes}
        preload={preload}
        {...placeholder}
        className={`object-cover ${className}`}
        style={{ objectPosition: focus }}
      />
    );
  }

  return (
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{
        backgroundColor: frame.tone,
        // A faint top light and floor shade give the mat a sense of space rather than a flat fill.
        backgroundImage:
          "radial-gradient(120% 70% at 50% 0%, rgb(255 255 255 / 0.28), transparent 60%), linear-gradient(to bottom, transparent 70%, rgb(32 32 30 / 0.05))",
      }}
    >
      <div
        className={`relative shadow-[0_1px_2px_rgb(32_32_30/0.08),0_10px_18px_-10px_rgb(32_32_30/0.25),0_28px_44px_-30px_rgb(32_32_30/0.4)] ${className}`}
        style={{ width: `${frame.widthPct}%`, maxWidth: frame.maxWidth, aspectRatio: frame.ratio }}
      >
        <Image
          src={src}
          alt={alt}
          aria-hidden={ariaHidden}
          fill
          sizes={sizes}
          preload={preload}
          {...placeholder}
          className="object-cover"
        />
      </div>
    </div>
  );
}
