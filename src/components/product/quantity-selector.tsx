"use client";

import { Minus, Plus } from "lucide-react";
import { useId } from "react";
import { site } from "@/lib/site";

type Props = {
  value: number;
  onChange: (value: number) => void;
  label: string;
  size?: "md" | "sm";
  max?: number;
};

export function QuantitySelector({ value, onChange, label, size = "md", max = site.maxQuantity }: Props) {
  const id = useId();
  const height = size === "md" ? "h-12" : "h-10";
  const button = `inline-flex ${height} w-10 items-center justify-center transition-colors hover:bg-sand disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent`;

  return (
    <div className={`inline-flex items-center border border-ink/25 ${height}`}>
      <button
        type="button"
        onClick={() => onChange(Math.max(1, value - 1))}
        disabled={value <= 1}
        className={button}
      >
        <Minus aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
        <span className="sr-only">Decrease quantity of {label}</span>
      </button>
      <label htmlFor={id} className="sr-only">
        Quantity of {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={1}
        max={max}
        value={value}
        onChange={(event) => {
          const next = Number.parseInt(event.target.value, 10);
          if (Number.isFinite(next)) onChange(Math.min(max, Math.max(1, next)));
        }}
        className="w-10 self-stretch bg-transparent text-center text-base tabular-nums sm:text-sm focus:outline-none focus-visible:outline-2 focus-visible:outline-ink"
      />
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className={button}
      >
        <Plus aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
        <span className="sr-only">Increase quantity of {label}</span>
      </button>
    </div>
  );
}
