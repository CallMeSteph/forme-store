import { blurData } from "./blur-data.generated";
import { imageMeta, type ImageKind } from "./image-meta.generated";

export type { ImageKind };

/**
 * Server-side helpers for local images.
 * Keep these out of client components so the generated maps are not shipped to the browser.
 */
export function blurProps(src: string): { placeholder?: "blur"; blurDataURL?: string } {
  const blurDataURL = blurData[src];
  return blurDataURL ? { placeholder: "blur", blurDataURL } : {};
}

/**
 * How a photo is presented inside a frame. Every photo sits on a tonal surface; what
 * changes per kind is how much surface shows and how the photo is mounted on it.
 *
 * - product: isolated piece on a studio backdrop → whole photo on a seamless surface,
 *            generous inner margin, soft lifted shadow.
 * - room:    interior scene → natural, wide framing with a slim proportional margin.
 * - detail:  close-up → clean full-bleed framing with gentle depth, no forced mat.
 *
 * fit:
 * - inset:   the photo fills the frame minus the kind's margin (cropping only scenes
 *            whose proportions already match the frame).
 * - contain: the whole photo, at its own proportions, centred on the surface.
 */
export type Presentation = {
  kind: ImageKind;
  fit: "inset" | "contain";
  /** Intrinsic width / height. */
  ratio: number;
  /** Surface colour behind the photo. */
  tone: string;
  /** CSS px cap so low-resolution sources are never enlarged past ~natural size. */
  maxWidth?: number;
  lowRes: boolean;
};

/**
 * card:    product cards (4:5).
 * gallery: product page gallery — never crops, as the frame changes shape by breakpoint.
 * tile:    collection / category tiles (editorial scenes, any frame shape).
 */
export type PresentationContext = "card" | "gallery" | "tile";

const FALLBACK: Presentation = { kind: "room", fit: "inset", ratio: 4 / 5, tone: "#ebe6dd", lowRes: false };

/** A scene wider than this (w/h) would lose too much of the piece if cropped into a 4:5 card. */
const CARD_CROP_LIMIT = 1.1;

export function presentationFor(src: string, context: PresentationContext = "card"): Presentation {
  const meta = imageMeta[src];
  if (!meta) return FALLBACK;
  const ratio = meta.width / meta.height;
  const base = {
    kind: meta.kind,
    ratio,
    tone: meta.tone,
    lowRes: meta.lowRes,
    maxWidth: meta.lowRes ? Math.round(meta.width * 1.1) : undefined,
  };

  if (context === "gallery") return { ...base, fit: "contain" };
  if (context === "tile") return { ...base, fit: "inset", maxWidth: undefined };
  // Cards: isolated pieces are always shown whole; wide scenes too; the rest fill the frame.
  if (meta.kind === "product" || ratio > CARD_CROP_LIMIT) return { ...base, fit: "contain" };
  return { ...base, fit: "inset", maxWidth: undefined };
}
