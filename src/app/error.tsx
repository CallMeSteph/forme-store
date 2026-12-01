"use client";

import Link from "next/link";
import { useEffect } from "react";
import { buttonStyles } from "@/components/ui/button";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="container-page grid min-h-[60vh] place-items-center py-24 text-center">
      <div className="max-w-xl">
        <p className="eyebrow text-ink-soft">Something went wrong</p>
        <h1 className="display mt-5 text-[2.75rem] sm:text-[4rem]">A small disturbance.</h1>
        <p className="mt-5 text-[0.9375rem] leading-7 text-ink-soft">
          This page could not be displayed. Please try again — your bag is saved on this device.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={() => retry()} className={buttonStyles.primary}>
            Try again
          </button>
          <Link href="/" className={buttonStyles.secondary}>
            Return home
          </Link>
        </div>
      </div>
    </section>
  );
}
