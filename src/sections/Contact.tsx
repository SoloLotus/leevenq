import { MessageCircle } from 'lucide-react';
import { site } from '@/config/site';
import { telLink, whatsappProps } from '@/lib/contacts';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

/** Финальный блок: единственная тёмная секция и одно действие — написать в WhatsApp. */
export function Contact() {
  const { contact, contacts } = site;

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="grain relative bg-cocoa py-28 text-ivory max-sm:py-20 sm:py-40"
    >
      <Reveal className="shell flex flex-col items-center text-center">
        <p className="eyebrow !text-ivory/75">Запись на курс</p>
        <h2
          id="contact-title"
          className="mt-6 max-w-3xl text-[3rem] leading-[1.02] !text-ivory sm:text-7xl lg:text-[5.5rem]"
        >
          {contact.title}
        </h2>
        <p className="mt-6 max-w-xl text-[1.08rem] text-ivory/80 sm:text-lg">{contact.text}</p>

        {/* Сообщение и кнопка одной ширины; на широких экранах сообщение — в одну строку */}
        <div className="mt-12 flex w-full max-w-md flex-col gap-8 sm:w-auto sm:max-w-none sm:min-w-md">
          {/* Как будет выглядеть сообщение в чате */}
          <figure>
            <figcaption className="sr-only">Готовое сообщение для WhatsApp</figcaption>
            <blockquote className="rounded-3xl rounded-br-md border border-ivory/20 bg-ivory/10 px-6 py-4 text-center sm:whitespace-nowrap">
              {contact.whatsappMessage}
            </blockquote>
          </figure>

          <Button
            {...whatsappProps}
            variant="light"
            size="lg"
            icon={<MessageCircle className="size-5" />}
            iconPosition="start"
            className="!h-auto min-h-16 w-full py-3 !text-[1.1rem] shadow-lift focus-visible:!outline-ivory"
          >
            Написать в WhatsApp
          </Button>
        </div>
        <p className="mt-4 max-w-sm text-sm text-ivory/70">{contact.buttonHint}</p>
        {contacts.phoneDisplay && (
          <a
            href={telLink()}
            className="mt-4 text-ivory tabular-nums underline underline-offset-4 focus-visible:outline-ivory"
          >
            Позвонить: {contacts.phoneDisplay}
          </a>
        )}
      </Reveal>
    </section>
  );
}
