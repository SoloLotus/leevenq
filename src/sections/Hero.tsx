import { ArrowRight } from 'lucide-react';
import { site } from '@/config/site';
import { whatsappProps } from '@/lib/contacts';
import { cn } from '@/lib/cn';
import { Button } from '@/components/ui/Button';
import { SmartImage } from '@/components/ui/SmartImage';

/** Какие работы стоят в витрине — по порядку слева направо. */
const SHOWCASE = [
  'set-blush-wrap',
  'dress-black-wrap',
  'dress-crimson',
  'dress-rose-tiered',
  'dress-cream-wrap',
  'tunic-burgundy',
  'dress-black-belt',
];

/** Веер: наклон и опускание каждой карточки; на телефоне видны только три средние. */
const FAN = [
  'translate-y-24 -rotate-12 max-lg:hidden',
  'translate-y-12 -rotate-8 max-sm:hidden',
  'translate-y-4 -rotate-4',
  'z-10',
  'translate-y-4 rotate-4',
  'translate-y-12 rotate-8 max-sm:hidden',
  'translate-y-24 rotate-12 max-lg:hidden',
];

/** Первый экран «Витрина»: крупный заголовок по центру и веер работ учениц. */
export function Hero() {
  const { hero, contacts, gallery } = site;
  const words = hero.title.split(' ');
  const head = words.slice(0, -2).join(' ');
  const tail = words.slice(-2).join(' ');
  const works = SHOWCASE.flatMap((name) =>
    gallery.items.filter((item) => item.src?.endsWith(`/${name}.webp`)),
  );

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="grain relative flex flex-col items-center overflow-hidden pt-[88px] pb-14 text-center sm:pt-[116px] lg:pb-20"
    >
      <div className="shell flex flex-col items-center gap-6 max-sm:gap-4">
        <p className="eyebrow animate-fade-up max-sm:animate-none">
          {site.brand.tagline} · {contacts.city}
        </p>
        <h1
          id="hero-title"
          className="max-w-5xl animate-fade-up text-[min(2.9rem,12.2vw)] leading-[1] [animation-delay:80ms] max-sm:animate-none sm:text-[clamp(3.5rem,6.6vw,5.9rem)]"
        >
          {head} <em className="font-normal italic">{tail}</em>
        </h1>
        <p className="max-w-2xl animate-fade-up text-[1.08rem] text-cocoa-soft [animation-delay:160ms] max-sm:order-2 sm:text-lg">
          {hero.lead}
        </p>
        <div
          data-has-cta
          className="flex animate-fade-up flex-col gap-3 self-stretch [animation-delay:240ms] max-sm:order-1 max-sm:animate-none sm:flex-row sm:justify-center"
        >
          <Button {...whatsappProps} size="lg" icon={<ArrowRight className="size-4" />}>
            {hero.cta}
          </Button>
          <Button href="#program" size="lg" variant="secondary">
            Программа курса
          </Button>
        </div>
      </div>

      <a
        href="#gallery"
        aria-label={gallery.title}
        className="mt-10 flex w-full animate-fade-up items-start justify-center px-2 pb-24 [animation-delay:320ms] max-sm:mt-8 max-sm:animate-none max-sm:pb-8"
      >
        {works.map((work, i) => (
          <span
            key={work.src}
            className={cn(
              'relative -mx-2 block w-[34vw] shrink-0 sm:-mx-3 sm:w-[23vw] lg:w-[clamp(170px,16vw,250px)]',
              FAN[i],
            )}
          >
            <SmartImage
              photo={{ ...work, alt: '' }}
              eager
              sizes="(min-width: 1024px) 250px, (min-width: 640px) 23vw, 34vw"
              placeholderLabel={work.caption}
              className="aspect-[3/4] rounded-[18px] border-[5px] border-white shadow-lift sm:rounded-[24px] sm:border-[7px]"
            />
          </span>
        ))}
      </a>

      <dl className="shell grid max-w-3xl grid-cols-3 text-center">
        {hero.highlights.map((item, i) => (
          <div key={item.label} className={i > 0 ? 'border-l border-line px-3' : 'px-3'}>
            <dt className="sr-only">{item.label}</dt>
            <dd className="flex flex-col gap-1">
              <span className="font-serif text-[1.6rem] leading-none sm:text-[2.4rem]">
                {item.value}
              </span>
              <span className="text-[0.82rem] leading-snug text-cocoa-soft sm:text-sm">
                {item.label}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
