import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '@/config/types';
import { useModalBehavior } from '@/hooks/useModalBehavior';
import { withBase } from '@/lib/url';
import { cn } from '@/lib/cn';
import { SmartImage } from './SmartImage';

interface LightboxProps {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

const SWIPE_THRESHOLD = 50;

/** Увеличил ли посетитель страницу щипком. */
const isZoomed = () => (window.visualViewport?.scale ?? 1) > 1.05;

/**
 * Полноэкранный просмотр фото:
 * ← / → и свайпы для перелистывания, Esc — закрыть, фокус удерживается
 * внутри окна, соседние фото подгружаются заранее.
 */
export function Lightbox({ items, index, onClose, onIndexChange }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const pointerStart = useRef<number | null>(null);
  const [zoomed, setZoomed] = useState(isZoomed);

  // Пока фото увеличено, палец двигает его, а не листает.
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const update = () => setZoomed(isZoomed());
    viewport.addEventListener('resize', update);
    return () => viewport.removeEventListener('resize', update);
  }, []);

  const count = items.length;
  const item = items[index];
  const go = (delta: number) => onIndexChange((index + delta + count) % count);

  useModalBehavior({ open: true, containerRef: dialogRef, onClose, initialFocusRef: closeRef });

  // Стрелки на клавиатуре
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') onIndexChange((index + 1) % count);
      if (event.key === 'ArrowLeft') onIndexChange((index - 1 + count) % count);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [index, count, onIndexChange]);

  // Предзагрузка соседних фото, чтобы листание было мгновенным
  useEffect(() => {
    for (const offset of [1, -1]) {
      const neighbour = items[(index + offset + count) % count];
      if (neighbour?.src) {
        const img = new Image();
        img.src = withBase(neighbour.src.replace(/\.webp$/, '.avif'));
      }
    }
  }, [index, count, items]);

  if (!item) return null;

  const onPointerDown = (e: PointerEvent) => {
    // Второй палец (щипок) отменяет свайп.
    pointerStart.current = e.isPrimary && !zoomed ? e.clientX : null;
  };
  const onPointerCancel = () => {
    pointerStart.current = null;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (pointerStart.current === null) return;
    const dx = e.clientX - pointerStart.current;
    pointerStart.current = null;
    if (Math.abs(dx) > SWIPE_THRESHOLD) go(dx < 0 ? 1 : -1);
  };

  const navButton =
    'grid size-12 place-items-center rounded-full bg-ivory/10 text-ivory ring-1 ring-ivory/25 backdrop-blur transition hover:bg-ivory/20 focus-visible:outline-ivory';

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Фото ${index + 1} из ${count}: ${item.caption}`}
      className="fixed inset-0 z-[100] flex animate-fade-in flex-col bg-[#2f2627]/[0.98] text-ivory"
    >
      <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-8">
        <p className="text-sm tracking-[0.12em] text-ivory/70 tabular-nums" aria-live="polite">
          {index + 1} / {count}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className={navButton}
          aria-label="Закрыть просмотр"
        >
          <X className="size-5" strokeWidth={1.5} />
        </button>
      </div>

      <div
        className={cn(
          'relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-20',
          !zoomed && 'touch-pan-y touch-pinch-zoom',
        )}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
      >
        <figure className="flex size-full max-w-5xl flex-col items-center justify-center gap-4">
          <SmartImage
            key={item.src ?? item.caption}
            photo={item}
            sizes="(min-width: 1024px) 1024px, 100vw"
            priority
            placeholderLabel={item.caption}
            className="size-full max-h-[72vh] rounded-xl"
            surfaceClassName="bg-transparent"
            fit="contain"
          />
          <figcaption className="text-center font-serif text-xl text-ivory/90 italic">
            {item.caption}
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Предыдущее фото"
          className={`${navButton} absolute top-1/2 left-3 hidden -translate-y-1/2 sm:left-6 sm:grid`}
        >
          <ChevronLeft className="size-5" strokeWidth={1.5} />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Следующее фото"
          className={`${navButton} absolute top-1/2 right-3 hidden -translate-y-1/2 sm:right-6 sm:grid`}
        >
          <ChevronRight className="size-5" strokeWidth={1.5} />
        </button>
      </div>

      {/* На телефоне кнопки — внизу, под большим пальцем */}
      <div className="flex items-center justify-center gap-4 px-4 pt-2 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:hidden">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Предыдущее фото"
          className={navButton}
        >
          <ChevronLeft className="size-5" strokeWidth={1.5} />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Следующее фото"
          className={navButton}
        >
          <ChevronRight className="size-5" strokeWidth={1.5} />
        </button>
      </div>
    </div>,
    document.body,
  );
}
