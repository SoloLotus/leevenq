import { MessageCircle } from 'lucide-react';
import { site } from '@/config/site';
import { whatsappLink } from '@/lib/contacts';
import { Accordion } from '@/components/ui/Accordion';
import { Reveal } from '@/components/ui/Reveal';

export function Faq() {
  const { faq } = site;

  return (
    <section data-has-cta aria-labelledby="faq-title" className="py-24 max-sm:py-16 sm:py-32">
      <div className="shell grid grid-cols-1 gap-12 max-sm:gap-8 lg:grid-cols-12 lg:gap-10">
        <Reveal className="flex flex-col gap-5 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <p className="eyebrow">Вопросы</p>
          <h2 id="faq-title" className="text-[2.35rem] leading-[1.05] sm:text-5xl lg:text-[3.4rem]">
            {faq.title}
          </h2>
          <p className="text-cocoa-soft">
            Не нашли ответ? Напишите нам — расскажем подробнее о курсе и поможем выбрать смену.
          </p>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 font-semibold underline decoration-sand underline-offset-[6px] transition hover:decoration-cocoa"
          >
            <MessageCircle aria-hidden="true" className="size-4" strokeWidth={1.5} />
            Задать вопрос в WhatsApp
          </a>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-8">
          <Accordion items={faq.items.map((item) => ({ question: item.q, answer: item.a }))} />
        </Reveal>
      </div>
    </section>
  );
}
