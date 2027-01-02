import { lazy, Suspense, useState } from 'react';
import { Expand } from 'lucide-react';
import { site } from '@/config/site';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SmartImage } from '@/components/ui/SmartImage';

// Лайтбокс нужен только после клика — грузим его отдельным чанком.
const Lightbox = lazy(() =>
  import('@/components/ui/Lightbox').then((m) => ({ default: m.Lightbox })),
);

/** Сколько фото показывать до нажатия «Показать все». */
const PREVIEW_COUNT = 8;

export function Gallery() {
  const { title, lead, items } = site.gallery;
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);

  const visible = expanded ? items : items.slice(0, PREVIEW_COUNT);

  const toggle = () => {
    // Сворачиваем — возвращаемся к началу галереи, чтобы не оказаться в другом разделе.
    if (expanded) document.getElementById('gallery')?.scrollIntoView();
    setExpanded(!expanded);
  };

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="py-24 max-sm:py-16 sm:py-32">
      <div className="shell">
        <SectionHeading id="gallery-title" eyebrow="Наши работы" title={title} lead={lead} />

        {/* Все кадры одного формата — ровная сетка */}
        <ul
          id="gallery-grid"
          className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-14 lg:grid-cols-4"
          aria-live="polite"
        >
          {visible.map((item, index) => (
            <li
              key={item.src ?? item.caption}
              className="group relative overflow-hidden rounded-[18px] shadow-soft sm:rounded-[22px]"
            >
              <SmartImage
                photo={item}
                sizes="(min-width: 1024px) 290px, (min-width: 640px) 50vw, calc(50vw - 26px)"
                placeholderLabel={item.caption}
                className="aspect-[3/4] transition-transform duration-700 ease-(--ease-soft) group-hover:scale-[1.03]"
              />
              {item.src && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 hidden items-end justify-between gap-3 bg-gradient-to-t from-cocoa/80 via-cocoa/30 to-transparent p-5 pt-16 text-ivory opacity-0 transition-opacity duration-500 group-focus-within:opacity-100 group-hover:opacity-100 sm:flex"
                >
                  <span className="font-serif text-xl italic">{item.caption}</span>
                  <Expand className="size-4 shrink-0" strokeWidth={1.5} />
                </span>
              )}
              {/* Кнопка-слой поверх фото: без текста внутри, имя — в aria-label */}
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                aria-label={`Открыть фото: ${item.caption}`}
                className="absolute inset-0 rounded-[18px] focus-visible:outline-offset-[-4px] sm:rounded-[22px]"
              />
            </li>
          ))}
        </ul>

        {items.length > PREVIEW_COUNT && (
          <div className="mt-8 flex justify-center">
            <Button
              variant="secondary"
              size="lg"
              onClick={toggle}
              aria-expanded={expanded}
              aria-controls="gallery-grid"
            >
              {expanded ? 'Свернуть' : `Показать все фото (${items.length})`}
            </Button>
          </div>
        )}
      </div>

      {openIndex !== null && (
        <Suspense fallback={null}>
          <Lightbox
            items={items}
            index={openIndex}
            onClose={() => setOpenIndex(null)}
            onIndexChange={setOpenIndex}
          />
        </Suspense>
      )}
    </section>
  );
}
