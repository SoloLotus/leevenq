import { useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { site } from '@/config/site';
import { whatsappProps } from '@/lib/contacts';
import { cn } from '@/lib/cn';
import { Button } from '@/components/ui/Button';
import { SmartImage } from '@/components/ui/SmartImage';

/** Три колонки работ; средняя движется в другую сторону. */
const COLUMNS = [
  'animate-drift [animation-duration:55s]',
  'animate-drift [animation-direction:reverse] [animation-duration:68s]',
  'animate-drift [animation-duration:61s]',
];

/** Первый экран «Подиум»: тёмный фон и медленно плывущие работы учениц. */
export function Hero() {
  const { hero, contacts, gallery } = site;
  const [paused, setPaused] = useState(false);
  const words = hero.title.split(' ');
  const head = words.slice(0, -2).join(' ');
  const tail = words.slice(-2).join(' ');

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="px-2.5 pt-[76px] pb-2.5 sm:px-4 sm:pb-4 lg:pt-[88px]"
    >
      <div className="relative flex flex-col overflow-hidden rounded-[28px] bg-cocoa text-ivory lg:min-h-[max(640px,calc(100svh-104px))] lg:justify-center">
        {/* Стена работ: только украшение, сами фото с подписями есть в галерее */}
        <div
          aria-hidden="true"
          className="relative h-[clamp(190px,calc(100svh-440px),430px)] overflow-hidden sm:h-[50svh] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-1/2"
        >
          <div className="absolute -inset-x-4 -inset-y-16 grid rotate-6 grid-cols-3 gap-3">
            {COLUMNS.map((animation, column) => {
              const works = gallery.items.filter((_, i) => i % 3 === column).slice(0, 5);
              return (
                <div key={animation} className="min-w-0">
                  <div
                    className={cn(
                      'motion-reduce:animate-none',
                      animation,
                      paused && '[animation-play-state:paused]',
                    )}
                  >
                    {/* Два одинаковых набора подряд — движение по кругу без стыка */}
                    {[...works, ...works].map((work, i) => (
                      <div key={`${work.src}-${i}`} className="pb-3">
                        <SmartImage
                          photo={{ ...work, alt: '' }}
                          eager
                          sizes="(min-width: 1024px) 220px, 34vw"
                          placeholderLabel={work.caption}
                          className="aspect-[3/4] rounded-[16px]"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cocoa via-transparent to-transparent lg:bg-gradient-to-r" />
        </div>

        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? 'Запустить движение фото' : 'Остановить движение фото'}
          className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-full bg-cocoa/70 text-ivory ring-1 ring-ivory/30 transition hover:bg-cocoa motion-reduce:hidden lg:top-auto lg:right-5 lg:bottom-5"
        >
          {paused ? (
            <Play aria-hidden="true" className="size-4" />
          ) : (
            <Pause aria-hidden="true" className="size-4" />
          )}
        </button>

        <div className="relative px-5 pt-1 pb-8 sm:px-10 sm:pb-12 lg:w-1/2 lg:py-12 lg:pr-2 lg:pl-14">
          <div className="flex flex-col gap-7 max-sm:gap-5">
            <p className="eyebrow animate-fade-up !text-ivory/75 max-sm:order-1 max-sm:animate-none">
              {site.brand.tagline} · {contacts.city}
            </p>
            <h1
              id="hero-title"
              className="animate-fade-up text-[min(2.8rem,11.6vw)] leading-[1.02] [animation-delay:80ms] max-sm:order-2 max-sm:animate-none sm:text-6xl lg:text-[clamp(3rem,5.2vw,4.9rem)]"
            >
              {head} <em className="font-normal text-rose italic">{tail}</em>
            </h1>
            <p className="max-w-xl animate-fade-up text-[1.08rem] text-ivory/80 [animation-delay:160ms] max-sm:order-4 sm:text-lg">
              {hero.lead}
            </p>
            <div
              data-has-cta
              className="flex animate-fade-up flex-col gap-3 [animation-delay:240ms] max-sm:order-3 max-sm:animate-none sm:flex-row sm:items-center"
            >
              <Button
                {...whatsappProps}
                size="lg"
                variant="light"
                icon={<ArrowRight className="size-4" />}
              >
                {hero.cta}
              </Button>
              <Button href="#program" size="lg" variant="outlineLight">
                Программа курса
              </Button>
            </div>

            <dl className="mt-2 grid max-w-xl animate-fade-up grid-cols-3 border-t border-ivory/20 pt-6 [animation-delay:320ms] max-sm:order-5 max-sm:mt-0">
              {hero.highlights.map((item, i) => (
                <div
                  key={item.label}
                  className={i > 0 ? 'border-l border-ivory/20 pl-4 sm:pl-6' : 'pr-4 sm:pr-6'}
                >
                  <dt className="sr-only">{item.label}</dt>
                  <dd className="flex flex-col gap-1">
                    <span className="font-serif text-[1.6rem] leading-none sm:text-[2rem]">
                      {item.value}
                    </span>
                    <span className="text-[0.82rem] leading-snug text-ivory/75 sm:text-sm">
                      {item.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
