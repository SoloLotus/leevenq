import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  /** Разрешить открывать несколько ответов одновременно. */
  allowMultiple?: boolean;
  /** Индекс ответа, открытого изначально. */
  defaultOpen?: number | null;
  className?: string;
}

/**
 * Доступный аккордеон по паттерну WAI‑ARIA:
 * кнопка с aria-expanded / aria-controls и панель role="region".
 * Плавное раскрытие на CSS grid (0fr → 1fr) — без измерения высоты в JS.
 */
export function Accordion({
  items,
  allowMultiple = false,
  defaultOpen = 0,
  className,
}: AccordionProps) {
  const baseId = useId();
  const [open, setOpen] = useState<Set<number>>(
    () => new Set(defaultOpen === null ? [] : [defaultOpen]),
  );

  const toggle = (index: number) => {
    setOpen((prev) => {
      const next = new Set(allowMultiple ? prev : []);
      if (prev.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <div className={cn('divide-y divide-line border-y border-line', className)}>
      {items.map((item, index) => {
        const isOpen = open.has(index);
        const buttonId = `${baseId}-q-${index}`;
        const panelId = `${baseId}-a-${index}`;
        return (
          <div key={item.question}>
            <h3 className="font-sans text-base font-normal tracking-normal">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-cocoa-deep"
              >
                <span className="font-serif text-[1.35rem] leading-snug font-medium sm:text-[1.5rem]">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'grid size-10 shrink-0 place-items-center rounded-full border border-cocoa/20 transition-all duration-500 ease-(--ease-soft)',
                    'group-hover:border-cocoa/50',
                    isOpen && 'rotate-45 border-cocoa bg-cocoa text-ivory group-hover:border-cocoa',
                  )}
                >
                  <Plus className="size-4" strokeWidth={1.5} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!isOpen}
              className={cn(
                'grid transition-[grid-template-rows,opacity] duration-500 ease-(--ease-soft)',
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pr-14 pb-7 text-[1.02rem] text-cocoa-soft">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
