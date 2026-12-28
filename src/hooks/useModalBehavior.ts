import { useEffect, useRef, type RefObject } from 'react';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Открытый слой добавляет запись в историю, чтобы «Назад» на телефоне закрывал его,
// а не уводил с сайта.
const HISTORY_FLAG = 'leevenqModal';
let pendingBack: number | undefined;

function addHistoryEntry() {
  if (pendingBack !== undefined) {
    // Эффект перезапустился (StrictMode): запись уже есть.
    window.clearTimeout(pendingBack);
    pendingBack = undefined;
    return;
  }
  try {
    history.pushState({ [HISTORY_FLAG]: true }, '');
  } catch {
    /* в песочнице history может быть недоступен — это не критично */
  }
}

function removeHistoryEntry() {
  pendingBack = window.setTimeout(() => {
    pendingBack = undefined;
    // Если закрыли кнопкой «Назад» или перешли по ссылке из меню, метки уже нет.
    if (history.state?.[HISTORY_FLAG]) history.back();
  }, 0);
}

interface Options {
  /** Открыт ли модальный слой. */
  open: boolean;
  /** Контейнер, внутри которого удерживается фокус. */
  containerRef: RefObject<HTMLElement | null>;
  /** Вызывается по Escape. */
  onClose: () => void;
  /** Элемент, получающий фокус при открытии (по умолчанию — первый фокусируемый). */
  initialFocusRef?: RefObject<HTMLElement | null>;
}

/**
 * Общее поведение модальных слоёв (меню, лайтбокс):
 * — фокус остаётся внутри слоя (Tab / Shift+Tab по кругу);
 * — Escape и кнопка «Назад» закрывают слой;
 * — прокрутка страницы под слоем блокируется без «прыжка» вёрстки;
 * — после закрытия фокус возвращается туда, где был.
 */
export function useModalBehavior({ open, containerRef, onClose, initialFocusRef }: Options) {
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const container = containerRef.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;

    // Блокируем прокрутку и компенсируем ширину полосы прокрутки.
    const { body, documentElement } = document;
    const scrollbar = window.innerWidth - documentElement.clientWidth;
    const prevOverflow = body.style.overflow;
    const prevPadding = body.style.paddingRight;
    body.style.overflow = 'hidden';
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;

    const focusFirst = () => {
      const target =
        initialFocusRef?.current ?? container?.querySelector<HTMLElement>(FOCUSABLE) ?? container;
      target?.focus({ preventScroll: true });
    };
    const raf = requestAnimationFrame(focusFirst);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab' || !container) return;
      const nodes = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => !el.closest('[inert], [hidden], [aria-hidden="true"]'),
      );
      if (nodes.length === 0) {
        event.preventDefault();
        return;
      }
      const first = nodes[0]!;
      const last = nodes[nodes.length - 1]!;
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !container.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !container.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };

    const onPopState = () => onCloseRef.current();
    addHistoryEntry();

    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      removeHistoryEntry();
      cancelAnimationFrame(raf);
      document.removeEventListener('keydown', onKeyDown);
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPadding;
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, [open, containerRef, initialFocusRef]);
}
