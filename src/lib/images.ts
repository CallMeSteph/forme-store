import { blurData } from "./blur-data.generated";
import { imageMeta } from "./image-meta.generated";

/**
 * Server-side helpers for local images.
 * Keep these out of client components so the generated maps are not shipped to the browser.
 */
export function blurProps(src: string): { placeholder?: "blur"; blurDataURL?: string } {
  const blurDataURL = blurData[src];
  return blurDataURL ? { placeholder: "blur", blurDataURL } : {};
}

/**
 * How a photo is composed inside a fixed-ratio frame.
 * - cover: the photo fills the frame (portrait shots that already fit).
 * - mat:   the whole photo is mounted on a tone sampled from its own edges, with a soft
 *          contact shadow — used when cropping would hide the piece (wide shots) or when
 *          the source is too small to fill the frame sharply.
 */
export type MediaFrame =
  | { mode: "cover" }
  | { mode: "mat"; tone: string; ratio: number; widthPct: number; maxWidth?: number };

type FrameOptions = {
  /** Frame aspect ratio (width / height). Product frames are 4:5. */
  frameRatio?: number;
  /** Sources narrower than this (px) are matted instead of being upscaled. */
  minSourceWidth?: number;
  /** Largest share of the frame width the mounted photo may take (percent). */
  maxWidthPct?: number;
};

export function frameFor(src: string, { frameRatio = 4 / 5, minSourceWidth = 0, maxWidthPct = 88 }: FrameOptions = {}): MediaFrame {
  const meta = imageMeta[src];
  if (!meta) return { mode: "cover" };
  const ratio = meta.width / meta.height;
  const tooWide = ratio > frameRatio * 1.375;
  const tooSmall = meta.width < minSourceWidth;
  if (!tooWide && !tooSmall) return { mode: "cover" };
  // Keep a mat on every side: at most maxWidthPct of the frame width and ~88% of its height.
  const widthPct = Math.round(Math.min(maxWidthPct, (88 * ratio) / frameRatio));
  return {
    mode: "mat",
    tone: meta.tone,
    ratio,
    widthPct,
    // Never enlarge a small source much beyond its natural size.
    maxWidth: tooSmall ? Math.round(meta.width * 1.1) : undefined,
  };
}
