import { Plus } from "lucide-react";

interface AccordionProps {
  items: Array<{ question: string; answer: string }>;
}

export function Accordion({ items }: AccordionProps) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => (
        <details key={item.question} className="group" open={i === 0}>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
            <span className="font-display text-xl text-ink sm:text-[22px]">{item.question}</span>
            <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-ink transition group-open:rotate-45 group-open:border-accent group-open:bg-accent group-open:text-navy">
              <Plus className="h-4 w-4" aria-hidden="true" />
            </span>
          </summary>
          <div className="max-w-2xl pb-6 pr-10 text-[15.5px] leading-relaxed text-muted">{item.answer}</div>
        </details>
      ))}
    </div>
  );
}