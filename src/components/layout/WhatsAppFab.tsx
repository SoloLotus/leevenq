import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { whatsappProps } from '@/lib/contacts';
import { cn } from '@/lib/cn';

/**
 * Плавающая кнопка WhatsApp — только на телефонах. Прячется, пока на экране
 * есть своя крупная кнопка (первый экран, финальный блок) или подвал.
 */
export function WhatsAppFab() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) onScreen.add(target);
        else onScreen.delete(target);
      }
      setVisible(onScreen.size === 0);
    });
    document
      .querySelectorAll('[data-has-cta], #contact, footer')
      .forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <a
      {...whatsappProps}
      aria-label="Написать в WhatsApp"
      className={cn(
        'fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-cocoa text-ivory shadow-lift ring-1 ring-ivory/40 transition-[opacity,translate,visibility] duration-300 sm:hidden',
        visible ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-3 opacity-0',
      )}
    >
      <MessageCircle aria-hidden="true" className="size-6" strokeWidth={1.6} />
    </a>
  );
}
