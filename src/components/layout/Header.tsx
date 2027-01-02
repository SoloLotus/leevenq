import { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import { site } from '@/config/site';
import { useScrolled } from '@/hooks/useScrolled';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { cn } from '@/lib/cn';
import { whatsappProps } from '@/lib/contacts';
import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';
import { MobileMenu } from './MobileMenu';

const sectionIds = site.navigation.map((item) => item.id);

export function Header() {
  const scrolled = useScrolled();
  const active = useScrollSpy(sectionIds);
  const [menuOpen, setMenuOpen] = useState(false);

  // Повернули планшет и экран стал широким: меню скрывается стилями, поэтому
  // закрываем его по-настоящему, иначе страница останется без прокрутки.
  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia('(min-width: 64rem)');
    const onChange = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    desktop.addEventListener('change', onChange);
    return () => desktop.removeEventListener('change', onChange);
  }, [menuOpen]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-(--ease-soft)',
        scrolled
          ? 'bg-ivory/85 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md backdrop-saturate-150 max-sm:bg-ivory/[0.97] max-sm:backdrop-filter-none'
          : 'bg-transparent',
      )}
    >
      <div
        className={cn(
          'shell flex items-center justify-between gap-6 transition-[height] duration-500 ease-(--ease-soft) lg:max-[1099px]:gap-3',
          scrolled ? 'h-[72px]' : 'h-[88px] max-sm:h-[72px]',
        )}
      >
        <a href="#home" className="rounded-md">
          <Logo />
          <span className="sr-only"> — на главную</span>
        </a>

        <nav aria-label="Основная навигация" className="hidden lg:block">
          <ul className="flex items-center min-[1100px]:gap-1 xl:gap-2">
            {site.navigation.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'relative rounded-full px-2 py-2 text-[0.9rem] font-medium whitespace-nowrap transition-colors duration-300 min-[1100px]:px-3.5',
                      isActive ? 'text-cocoa' : 'text-cocoa-soft hover:text-cocoa',
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'stitch absolute inset-x-2 -bottom-0.5 origin-left transition-transform duration-500 ease-(--ease-soft) min-[1100px]:inset-x-3.5',
                        isActive ? 'scale-x-100' : 'scale-x-0',
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <Button {...whatsappProps}>Записаться на курс</Button>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="Открыть меню"
            className="grid size-11 place-items-center rounded-full border border-cocoa/20 text-cocoa transition hover:border-cocoa/50 hover:bg-white/60 lg:hidden"
          >
            <Menu className="size-5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} active={active} />
    </header>
  );
}
