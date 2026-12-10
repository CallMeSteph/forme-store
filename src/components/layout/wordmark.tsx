import Link from "next/link";
import { site } from "@/lib/site";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} — ${site.descriptor}, home`}
      className={`inline-block py-2.5 font-serif text-[1.5rem] leading-none tracking-[var(--tracking-wordmark)] [margin-right:calc(var(--tracking-wordmark)*-1)] ${className}`}
    >
      FORME
    </Link>
  );
}
