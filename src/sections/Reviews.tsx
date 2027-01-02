import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { site } from '@/config/site';
import { useIsClient } from '@/hooks/useIsClient';
import { cn } from '@/lib/cn';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';

/**
 * Отзывы занимают много места, поэтому сначала видно только их начало.
 * Сворачиваем лишь когда работает JavaScript: без него кнопка не нажмётся,
 * так что в готовом HTML все отзывы открыты.
 */
export function Reviews() {
  const { title, lead, items } = site.reviews;
  const isClient = useIsClient();
  const [expanded, setExpanded] = useState(false);
  const collapsed = isClient && !expanded;

  const toggle = () => {
    // Сворачиваем — возвращаемся к началу отзывов, чтобы не оказаться в другом разделе.
    if (expanded) document.getElementById('reviews')?.scrollIntoView();
    setExpanded(!expanded);
  };

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="bg-ivory-deep py-24 max-sm:py-16 sm:py-32"
    >
      <div className="shell">
        <SectionHeading id="reviews-title" eyebrow="Отзывы" title={title} lead={lead} />

        <div
          id="reviews-list"
          className={cn('relative mt-12 lg:mt-14', collapsed && 'max-h-[26rem] overflow-hidden')}
        >
          <ul className="gap-5 md:columns-2 lg:columns-3">
            {items.map((review) => (
              <li key={review.text} className="mb-4 break-inside-avoid sm:mb-5">
                <figure className="rounded-[22px] border border-line bg-white px-6 pt-4 pb-6 sm:px-7 sm:pb-7">
                  <span
                    aria-hidden="true"
                    className="block h-6 font-serif text-4xl leading-6 text-sand"
                  >
                    «
                  </span>
                  <blockquote lang={review.lang} className="mt-1 break-words whitespace-pre-line">
                    {review.text}
                  </blockquote>
                </figure>
              </li>
            ))}
          </ul>
          {collapsed && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ivory-deep to-transparent"
            />
          )}
        </div>

        {isClient && (
          <div className="mt-6 flex justify-center">
            <Button
              variant="secondary"
              size="lg"
              onClick={toggle}
              aria-expanded={expanded}
              aria-controls="reviews-list"
              icon={
                <ChevronDown
                  className={cn('size-4 transition-transform', expanded && 'rotate-180')}
                  strokeWidth={1.5}
                />
              }
            >
              {expanded ? 'Свернуть отзывы' : `Читать все отзывы (${items.length})`}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
