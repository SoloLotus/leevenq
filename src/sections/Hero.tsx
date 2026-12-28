import { ArrowRight } from 'lucide-react';
import { site } from '@/config/site';
import { whatsappProps } from '@/lib/contacts';
import { HERO_SIZES } from '@/lib/images';
import { Button } from '@/components/ui/Button';
import { SmartImage } from '@/components/ui/SmartImage';
import { CircularBadge } from '@/components/ui/CircularBadge';

export function Hero() {
  const { hero, contacts } = site;
  // «…своими руками» — выделяем курсивом последние два слова заголовка.
  const words = hero.title.split(' ');
  const head = words.slice(0, -2).join(' ');
  const tail = words.slice(-2).join(' ');

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="grain relative overflow-hidden pt-[112px] pb-16 max-sm:pt-[88px] max-sm:pb-12 sm:pt-[128px] lg:pt-[140px] lg:pb-24"
    >
      {/* Мягкая «ткань» за фотографией, уходящая за край экрана */}
      <div
        aria-hidden="true"
        className="absolute right-0 bottom-0 -z-10 h-[36%] w-full bg-blush/70 max-sm:hidden lg:top-0 lg:bottom-auto lg:h-[88%] lg:w-[44%] lg:rounded-bl-[200px]"
      />

      {/* На телефоне порядок другой: заголовок, фото, кнопки, текст — всё важное на первом экране */}
      <div className="shell grid grid-cols-1 items-center gap-12 max-sm:gap-5 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col gap-7 max-sm:contents lg:col-span-7 lg:pr-6">
          <p className="eyebrow animate-fade-up max-sm:order-1 max-sm:animate-none">
            {site.brand.tagline} · {contacts.city}
          </p>
          <h1
            id="hero-title"
            className="animate-fade-up text-[2.9rem] leading-[1.02] [animation-delay:80ms] max-sm:order-2 max-sm:animate-none max-sm:text-[min(2.9rem,12.4vw)] sm:text-6xl lg:text-[4.6rem] xl:text-[5.1rem]"
          >
            {head} <em className="font-normal italic">{tail}</em>
          </h1>
          <p className="max-w-xl animate-fade-up text-[1.08rem] text-cocoa-soft [animation-delay:160ms] max-sm:order-5 max-sm:mt-2 sm:text-lg">
            {hero.lead}
          </p>
          <div
            data-has-cta
            className="flex animate-fade-up flex-col gap-3 [animation-delay:240ms] max-sm:order-4 max-sm:mt-3 max-sm:animate-none sm:flex-row sm:items-center"
          >
            <Button {...whatsappProps} size="lg" icon={<ArrowRight className="size-4" />}>
              {hero.cta}
            </Button>
            <Button href="#program" size="lg" variant="secondary">
              Программа курса
            </Button>
          </div>

          <dl className="mt-4 grid max-w-xl animate-fade-up grid-cols-3 border-t border-line pt-6 [animation-delay:320ms] max-sm:order-6 max-sm:mt-1">
            {hero.highlights.map((item, i) => (
              <div
                key={item.label}
                className={i > 0 ? 'border-l border-line pl-4 sm:pl-6' : 'pr-4 sm:pr-6'}
              >
                <dt className="sr-only">{item.label}</dt>
                <dd className="flex flex-col gap-1">
                  <span className="font-serif text-[1.6rem] leading-none sm:text-[2rem]">
                    {item.value}
                  </span>
                  <span className="text-[0.82rem] leading-snug text-cocoa-soft sm:text-sm">
                    {item.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-[460px] max-sm:order-3 max-sm:mt-2 lg:col-span-5 lg:max-w-none">
          <div className="relative animate-fade-in [animation-delay:150ms] max-sm:animate-none">
            <SmartImage
              photo={hero.image}
              priority
              sizes={HERO_SIZES}
              fade={false}
              placeholderLabel="Ателье leevenq"
              className="arch aspect-[4/5.2] shadow-lift max-sm:aspect-auto max-sm:h-[clamp(170px,calc(100svh-400px),340px)] max-sm:[border-radius:50%_50%_24px_24px/90px_90px_24px_24px]"
              imgClassName="animate-slow-zoom max-sm:animate-none max-sm:object-[50%_32%]"
            />
            {/* Тонкая «строчка» по контуру арки */}
            <div
              aria-hidden="true"
              className="arch pointer-events-none absolute -inset-3 border border-dashed border-sand/70 max-sm:-inset-2 max-sm:[border-radius:50%_50%_30px_30px/98px_98px_30px_30px]"
            />
          </div>

          <div className="absolute -bottom-6 -left-3 w-[38%] animate-fade-up [animation-delay:500ms] max-sm:-bottom-3 max-sm:-left-1 max-sm:w-[25%] sm:-left-10">
            <SmartImage
              photo={hero.detailImage}
              sizes="(min-width: 640px) 200px, 27vw"
              placeholderLabel="Работа с тканью"
              className="aspect-square rounded-full border-[6px] border-ivory shadow-soft"
            />
          </div>

          <CircularBadge
            text={`${site.brand.fullName} • ${site.brand.tagline} • ${contacts.city} • `}
            className="absolute -top-8 -right-2 hidden size-28 animate-fade-in [animation-delay:700ms] sm:block lg:-right-8"
          />
        </div>
      </div>
    </section>
  );
}
