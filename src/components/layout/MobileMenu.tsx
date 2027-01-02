import { useRef, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, MapPin, X } from 'lucide-react';
import { site } from '@/config/site';
import { useModalBehavior } from '@/hooks/useModalBehavior';
import { useIsClient } from '@/hooks/useIsClient';
import { fullLocation, whatsappProps } from '@/lib/contacts';
import { scrollToSection } from '@/lib/navigation';
import { cn } from '@/lib/cn';
import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  active: string;
}

/** Полноэкранное меню для телефонов и планшетов. */
export function MobileMenu({ open, onClose, active }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const isClient = useIsClient();
  useModalBehavior({ open, containerRef: panelRef, onClose });

  const navigate = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    // Запись «меню открыто» в истории заменяем на раздел — иначе закрытие меню
    // откатило бы переход.
    try {
      history.replaceState(null, '', `#${id}`);
    } catch {
      /* в песочнице history может быть недоступен */
    }
    onClose();
    // Ждём кадр, чтобы снялась блокировка прокрутки страницы.
    requestAnimationFrame(() => scrollToSection(id));
  };

  // Портал в <body>: у шапки есть backdrop-filter, который иначе «запер» бы
  // fixed‑слой меню внутри её высоты. На сервере body нет — меню не рендерим.
  if (!isClient) return null;

  return createPortal(
    <div
      id="mobile-menu"
      className={cn('fixed inset-0 z-[60] lg:hidden', open ? 'visible' : 'invisible delay-500')}
      inert={!open}
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className={cn(
          'absolute inset-0 bg-cocoa/25 backdrop-blur-sm transition-opacity duration-500',
          open ? 'opacity-100' : 'opacity-0',
        )}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Меню"
        className={cn(
          'grain absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-ivory shadow-lift transition-transform duration-500 ease-(--ease-soft)',
          open ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        <div className="flex h-[88px] shrink-0 items-center justify-between px-6 [@media(max-height:500px)]:h-16">
          <Logo />
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть меню"
            className="grid size-11 place-items-center rounded-full border border-cocoa/20 transition hover:border-cocoa/50"
          >
            <X className="size-5" strokeWidth={1.5} />
          </button>
        </div>

        <nav
          aria-label="Мобильная навигация"
          className="min-h-0 flex-1 overflow-y-auto px-6 pt-6 [@media(max-height:500px)]:pt-0"
        >
          <ul className="flex flex-col">
            {site.navigation.map((item, i) => (
              <li
                key={item.id}
                className={cn(
                  'border-b border-line transition-[opacity,transform] duration-500 ease-(--ease-soft)',
                  open ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0',
                )}
                style={{ transitionDelay: open ? `${120 + i * 50}ms` : '0ms' }}
              >
                <a
                  href={`#${item.id}`}
                  onClick={(e) => navigate(e, item.id)}
                  aria-current={active === item.id ? 'location' : undefined}
                  className="group flex items-center justify-between py-5 font-serif text-[1.9rem] leading-none [@media(max-height:500px)]:py-2.5 [@media(max-height:500px)]:text-2xl"
                >
                  <span className={active === item.id ? 'italic' : undefined}>{item.label}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-5 text-cocoa-soft transition-transform group-hover:translate-x-1"
                    strokeWidth={1.25}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-4 border-t border-line px-6 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] [@media(max-height:500px)]:pt-3 [@media(max-height:500px)]:pb-3">
          <Button
            {...whatsappProps}
            size="lg"
            onClick={onClose}
            icon={<ArrowRight className="size-4" />}
          >
            Записаться на курс
          </Button>
          <span className="inline-flex items-center gap-2 text-sm text-cocoa-soft [@media(max-height:500px)]:hidden">
            <MapPin aria-hidden="true" className="size-4" strokeWidth={1.5} />
            {fullLocation()}
          </span>
        </div>
      </div>
    </div>,
    document.body,
  );
}
