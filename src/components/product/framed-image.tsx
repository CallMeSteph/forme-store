import Image from "next/image";
import type { CSSProperties } from "react";
import type { Presentation } from "@/lib/images";

type Props = {
  src: string;
  alt: string;
  presentation: Presentation;
  sizes: string;
  preload?: boolean;
  focus?: string;
  blurDataURL?: string;
  /** Classes for the moving element (the mounted photo), e.g. hover scale. */
  className?: string;
  ariaHidden?: boolean;
};

/**
 * Inner margin and depth per kind. Margins use container-query units so they stay
 * proportional to the frame, from a 160px mobile card to a 900px gallery.
 */
const KIND = {
  product: {
    // Whole photo, ~8–9% surface on the tighter axis.
    contain: { w: 83, h: 84 },
    inset: "clamp(12px, 9cqw, 64px)",
    shadow:
      "0 1px 2px rgb(32 32 30 / 0.07), 0 10px 22px -12px rgb(32 32 30 / 0.24), 0 34px 56px -30px rgb(32 32 30 / 0.34)",
  },
  room: {
    contain: { w: 92, h: 90 },
    inset: "clamp(7px, 4.25cqw, 30px)",
    shadow:
      "0 1px 2px rgb(32 32 30 / 0.09), 0 8px 16px -10px rgb(32 32 30 / 0.2), 0 24px 40px -24px rgb(32 32 30 / 0.4)",
  },
  detail: {
    contain: { w: 100, h: 100 },
    inset: "0px",
    shadow: "none",
  },
} as const;

/** Soft daylight from the upper left and a faint floor shade give the surface depth. */
const surfaceLight =
  "radial-gradient(120% 85% at 22% 0%, rgb(255 255 255 / 0.38), transparent 58%), linear-gradient(to bottom, transparent 58%, rgb(32 32 30 / 0.06))";

/**
 * Renders a photo on a tonal surface inside a positioned frame (the parent must be
 * `relative` with a defined size, e.g. an aspect-ratio box). Pure and hook-free, so it
 * works in both server and client components.
 */
export function FramedImage({
  src,
  alt,
  presentation,
  sizes,
  preload,
  focus,
  blurDataURL,
  className = "",
  ariaHidden,
}: Props) {
  const { kind, fit, ratio, tone, maxWidth } = presentation;
  const spec = KIND[kind];
  const placeholder = blurDataURL ? ({ placeholder: "blur", blurDataURL } as const) : {};
  const fullBleed = kind === "detail" && fit === "inset";

  const mountStyle: CSSProperties =
    fit === "contain"
      ? {
          width: `min(${spec.contain.w}cqw, ${spec.contain.h}cqh * ${ratio.toFixed(4)})`,
          aspectRatio: ratio,
          maxWidth,
          // A contained close-up still sits on the surface, so it borrows the scene shadow.
          boxShadow: kind === "detail" ? KIND.room.shadow : spec.shadow,
        }
      : { position: "absolute", inset: spec.inset, boxShadow: spec.shadow === "none" ? undefined : spec.shadow };

  return (
    <div
      className="absolute inset-0 flex items-center justify-center [container-type:size]"
      style={{ backgroundColor: tone, backgroundImage: surfaceLight }}
    >
      <div className={`relative overflow-hidden ${className}`} style={mountStyle}>
        <Image
          src={src}
          alt={alt}
          aria-hidden={ariaHidden}
          fill
          sizes={sizes}
          preload={preload}
          {...placeholder}
          className="object-cover"
          style={{ objectPosition: fit === "inset" ? focus : undefined }}
        />
        {fullBleed ? (
          // Close-ups keep a clean frame; a faint inner falloff stops them reading as flat.
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_rgb(32_32_30/0.05),inset_0_-60px_80px_-60px_rgb(32_32_30/0.18)]"
          />
        ) : null}
      </div>
      {/* Hairline edge so pale surfaces never dissolve into the ivory page. */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 ring-1 ring-ink/[0.07] ring-inset" />
    </div>
  );
}
