import { useEffect, useRef, useState } from 'react';

/** static — виден без анимации, hidden — ждёт прокрутки, shown — проявляется. */
type RevealState = 'static' | 'hidden' | 'shown';

/**
 * Появление блока при прокрутке. В готовом HTML всё видно: прячется только то,
 * что целиком ниже экрана, и только когда JavaScript уже работает. Если скрипт
 * не загрузился (плохая связь), пустых мест на странице не будет.
 */
export function useReveal<T extends Element>() {
  const ref = useRef<T>(null);
  const [state, setState] = useState<RevealState>('static');

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          setState((current) => (current === 'hidden' ? 'shown' : current));
          observer.disconnect();
        } else if (entry.boundingClientRect.top >= window.innerHeight) {
          setState('hidden');
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, state } as const;
}
