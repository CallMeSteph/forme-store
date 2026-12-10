/** Shared button / CTA class recipes. Kept as strings so they work on <a>, <Link> and <button>. */

const base =
  "inline-flex items-center justify-center gap-2.5 text-[0.8125rem] font-medium tracking-[0.06em] uppercase transition-colors duration-300 ease-[var(--ease-soft)] disabled:cursor-not-allowed disabled:opacity-50";

export const buttonStyles = {
  primary: `${base} h-12 px-7 bg-ink text-ivory hover:bg-[#3a3935]`,
  secondary: `${base} h-12 px-7 border border-ink text-ink hover:bg-ink hover:text-ivory`,
  light: `${base} h-12 px-7 bg-ivory text-ink hover:bg-paper`,
  lightOutline: `${base} h-12 px-7 border border-ivory/80 text-ivory hover:bg-ivory hover:text-ink`,
  text: "group inline-flex min-h-10 items-center gap-2 text-[0.8125rem] font-medium tracking-[0.06em] uppercase underline decoration-1 underline-offset-[6px] decoration-ink/30 transition-colors hover:decoration-ink",
};
