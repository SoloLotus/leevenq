import { MapPin, MessageCircle } from 'lucide-react';
import { site } from '@/config/site';
import { fullLocation, mapLink, telLink, whatsappLink } from '@/lib/contacts';
import { useCurrentYear } from '@/hooks/useCurrentYear';
import { Logo } from '@/components/ui/Logo';

export function Footer() {
  const year = useCurrentYear();
  const { contacts } = site;

  return (
    <footer className="bg-ivory text-cocoa">
      <div className="shell grid grid-cols-1 gap-12 py-16 max-sm:gap-9 max-sm:py-12 md:grid-cols-[1.4fr_1fr_1fr] md:py-20">
        <div className="flex flex-col gap-5">
          <Logo />
          <p className="max-w-xs text-cocoa-soft">{site.brand.description}.</p>
          <a
            href={mapLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 text-cocoa-soft underline-offset-4 hover:text-cocoa hover:underline"
          >
            <MapPin aria-hidden="true" className="size-4" strokeWidth={1.5} />
            {fullLocation()}
          </a>
        </div>

        <nav aria-label="Навигация в подвале">
          <p className="mb-5 text-[0.75rem] font-semibold tracking-[0.18em] text-cocoa-soft uppercase">
            Разделы
          </p>
          <ul className="flex flex-col gap-3">
            {site.navigation.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="text-cocoa-soft underline-offset-4 transition-colors hover:text-cocoa hover:underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-5 text-[0.75rem] font-semibold tracking-[0.18em] text-cocoa-soft uppercase">
            Связаться
          </p>
          <ul className="flex flex-col gap-3">
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-cocoa-soft underline-offset-4 hover:text-cocoa hover:underline"
              >
                <MessageCircle aria-hidden="true" className="size-4" strokeWidth={1.5} />
                Написать в WhatsApp
              </a>
            </li>
            {contacts.phoneDisplay && (
              <li>
                <a href={telLink()} className="text-cocoa-soft tabular-nums hover:text-cocoa">
                  {contacts.phoneDisplay}
                </a>
              </li>
            )}
            {contacts.instagram && (
              <li>
                <a
                  href={contacts.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cocoa-soft underline-offset-4 hover:text-cocoa hover:underline"
                >
                  Instagram
                </a>
              </li>
            )}
            {contacts.telegram && (
              <li>
                <a
                  href={contacts.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cocoa-soft underline-offset-4 hover:text-cocoa hover:underline"
                >
                  Telegram
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="shell flex flex-col gap-2 py-6 text-sm text-cocoa-soft sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.brand.fullName}. Все права защищены.
          </p>
          <a href="#home" className="w-fit underline-offset-4 hover:text-cocoa hover:underline">
            Наверх ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
