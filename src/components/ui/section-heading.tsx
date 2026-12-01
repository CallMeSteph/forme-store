import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  id?: string;
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, action, id, as = "h2", className = "" }: Props) {
  const Heading = as;
  return (
    <div className={`flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between ${className}`}>
      <div className="max-w-2xl">
        {eyebrow ? <p className="eyebrow text-ink-soft">{eyebrow}</p> : null}
        <Heading id={id} className="display mt-3 text-[2.5rem] sm:text-[3.25rem]">
          {title}
        </Heading>
        {description ? <p className="mt-4 max-w-xl text-[0.9375rem] leading-7 text-ink-soft">{description}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
