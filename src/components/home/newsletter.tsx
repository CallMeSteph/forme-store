"use client";

import { Check } from "lucide-react";
import { useId, useState } from "react";
import { buttonStyles } from "@/components/ui/button";

export function Newsletter() {
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const inputId = useId();
  const noteId = useId();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    if (!email) return;
    // Demonstration only: nothing is sent or stored.
    setSubmittedEmail(email);
    event.currentTarget.reset();
  }

  return (
    <section aria-labelledby="newsletter-title" className="border-t border-line bg-paper">
      <div className="container-page grid gap-10 py-20 sm:py-24 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <p className="eyebrow text-ink-soft">Letters from the studio</p>
          <h2 id="newsletter-title" className="display mt-4 text-[2.5rem] text-balance sm:text-[3.25rem]">
            Slow news, <em className="italic">occasionally.</em>
          </h2>
          <p className="mt-4 max-w-md text-[0.9375rem] leading-7 text-ink-soft">
            New pieces, studio visits and notes on materials — a few times a season, never more.
          </p>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          {submittedEmail ? (
            <div role="status" className="animate-rise-in border border-line bg-ivory p-6">
              <p className="flex items-center gap-2 font-medium">
                <Check aria-hidden="true" className="size-4 text-olive-deep" strokeWidth={2} />
                Thank you — you&rsquo;re on the list (in spirit).
              </p>
              <p className="mt-2 text-sm leading-6 text-ink-soft">
                This newsletter is a frontend demonstration. {submittedEmail} was not sent, stored or
                shared anywhere.
              </p>
              <button
                type="button"
                onClick={() => setSubmittedEmail(null)}
                className="mt-4 text-sm underline underline-offset-4"
              >
                Try another address
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} aria-describedby={noteId}>
              <label htmlFor={inputId} className="eyebrow text-ink-soft">
                Email address
              </label>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                <input
                  id={inputId}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="h-12 w-full min-w-0 border sm:flex-1 border-ink/25 bg-ivory px-4 text-base sm:text-[0.9375rem] placeholder:text-taupe focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                />
                <button type="submit" className={buttonStyles.primary}>
                  Subscribe
                </button>
              </div>
              <p id={noteId} className="mt-3 text-xs leading-5 text-ink-soft">
                Demonstration only — this portfolio form does not collect or send your email.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
