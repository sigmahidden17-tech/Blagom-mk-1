import type { ReactNode } from "react";
import { Icon } from "./Icon";

/** Акордеон на нативному <details>: працює без JS і доступний з клавіатури. */
export function Accordion({ items }: { items: { title: string; content: ReactNode }[] }) {
  return (
    <div className="border-t border-border-thin">
      {items.map((item) => (
        <details key={item.title} className="group border-b border-border-thin">
          <summary className="text-body-medium flex cursor-pointer list-none items-center justify-between py-4 [&::-webkit-details-marker]:hidden">
            {item.title}
            <Icon name="plus" size={20} className="transition-transform group-open:rotate-45" />
          </summary>
          <div className="text-body-sm pb-5 text-text-secondary">{item.content}</div>
        </details>
      ))}
    </div>
  );
}
