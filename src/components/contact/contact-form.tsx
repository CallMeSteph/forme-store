"use client";

import { Check } from "lucide-react";
import { useId, useState } from "react";
import { buttonStyles } from "@/components/ui/button";

const topics = ["Product question", "Delivery & returns", "Studio visit", "Trade & interiors", "Something else"];

const field =
  "mt-2 w-full border border-ink/25 bg-paper px-4 text-base sm:text-[0.9375rem] placeholder:text-taupe focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

export function ContactForm() {
  const [sentName, setSentName] = useState<string | null>(null);
  const id = useId();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    // Demonstration only: the message is not sent or stored.
    setSentName(String(data.get("name") ?? "").trim() || "there");
    event.currentTarget.reset();
  }

  if (sentName) {
    return (
      <div role="status" className="animate-rise-in border border-line bg-paper p-6 sm:p-8">
        <p className="flex items-center gap-2 font-medium">
          <Check aria-hidden="true" className="size-4 text-olive-deep" strokeWidth={2} />
          Thank you, {sentName}.
        </p>
        <p className="mt-3 text-sm leading-6 text-ink-soft">
          This contact form is a frontend demonstration for a fictional brand, so your message was
          not sent or stored. In a live store it would reach the client care team.
        </p>
        <button type="button" onClick={() => setSentName(null)} className="mt-5 text-sm underline underline-offset-4">
          Write another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" aria-describedby={`${id}-note`}>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="eyebrow text-ink-soft">
            Name
          </label>
          <input id={`${id}-name`} name="name" type="text" required autoComplete="name" className={`${field} h-12`} />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="eyebrow text-ink-soft">
            Email
          </label>
          <input id={`${id}-email`} name="email" type="email" required autoComplete="email" className={`${field} h-12`} />
        </div>
      </div>
      <div>
        <label htmlFor={`${id}-topic`} className="eyebrow text-ink-soft">
          Topic
        </label>
        <select id={`${id}-topic`} name="topic" defaultValue={topics[0]} className={`${field} h-12`}>
          {topics.map((topic) => (
            <option key={topic}>{topic}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${id}-message`} className="eyebrow text-ink-soft">
          Message
        </label>
        <textarea id={`${id}-message`} name="message" required rows={5} className={`${field} py-3`} />
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" className={buttonStyles.primary}>
          Send message
        </button>
        <p id={`${id}-note`} className="text-xs leading-5 text-ink-soft">
          Demonstration form — nothing is sent or stored.
        </p>
      </div>
    </form>
  );
}
