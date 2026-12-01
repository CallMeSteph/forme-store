import { blurData } from "./blur-data.generated";

/**
 * Server-side helper: returns next/image placeholder props for a local image.
 * Keep this out of client components so the placeholder map is not shipped to the browser.
 */
export function blurProps(src: string): { placeholder?: "blur"; blurDataURL?: string } {
  const blurDataURL = blurData[src];
  return blurDataURL ? { placeholder: "blur", blurDataURL } : {};
}
