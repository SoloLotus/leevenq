import { ArrowRight } from 'lucide-react';
import { site } from '@/config/site';
import { whatsappProps } from '@/lib/contacts';
import { HERO_SIZES } from '@/lib/images';
import { Button } from '@/components/ui/Button';
import { SmartImage } from '@/components/ui/SmartImage';

/** Первый экран «Мастерская»: фото во всю половину экрана, без рамок. */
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
      className="grain relative flex flex-col pt-[72px] lg:min-h-[max(660px,100svh)] lg:justify-center lg:pt-[88px]"
    >
      <div className="relative lg:absolute lg:top-[88px] lg:right-0 lg:bottom-0 lg:w-1/2">
        <SmartImage
          photo={hero.image}
          priority
          fade={false}
          sizes={HERO_SIZES}
          placeholderLabel="Ателье leevenq"
          className="h-[clamp(180px,calc(100svh-450px),440px)] sm:h-[52svh] lg:h-full"
          imgClassName="animate-slow-zoom max-lg:object-[50%_22%] max-sm:animate-none"
        />
        {/* На узком экране фото мягко переходит в фон */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ivory to-transparent lg:hidden"
        />
        <div className="absolute bottom-8 left-8 w-36 animate-fade-up [animation-delay:500ms] max-lg:hidden">
          <SmartImage
            photo={hero.detailImage}
            sizes="160px"
            placeholderLabel="Работа с тканью"
            className="aspect-square rounded-full border-[6px] border-ivory shadow-lift"
          />
        </div>
      </div>

      <div className="shell pt-5 pb-12 sm:pt-10 lg:py-10">
        <div className="flex flex-col gap-7 max-sm:gap-5 lg:w-[calc(50%-2.5rem)]">
          <p className="eyebrow animate-fade-up max-sm:order-1 max-sm:animate-none">
            {site.brand.tagline} · {contacts.city}
          </p>
          <h1
            id="hero-title"
            className="animate-fade-up text-[min(2.9rem,12.4vw)] leading-[1.02] [animation-delay:80ms] max-sm:order-2 max-sm:animate-none sm:text-6xl lg:text-[clamp(3rem,5.2vw,4.6rem)]"
          >
            {head} <em className="font-normal italic">{tail}</em>
          </h1>
          <p className="max-w-xl animate-fade-up text-[1.08rem] text-cocoa-soft [animation-delay:160ms] max-sm:order-4 sm:text-lg">
            {hero.lead}
          </p>
          <div
            data-has-cta
            className="flex animate-fade-up flex-col gap-3 [animation-delay:240ms] max-sm:order-3 max-sm:animate-none sm:flex-row sm:flex-wrap sm:items-center"
          >
            <Button {...whatsappProps} size="lg" icon={<ArrowRight className="size-4" />}>
              {hero.cta}
            </Button>
            <Button href="#program" size="lg" variant="secondary">
              Программа курса
            </Button>
          </div>

          <dl className="mt-2 grid max-w-xl animate-fade-up grid-cols-3 border-t border-line pt-6 [animation-delay:320ms] max-sm:order-5 max-sm:mt-0">
            {hero.highlights.map((item, i) => (
              <div
                key={item.label}
                className={i > 0 ? 'border-l border-line pl-4 sm:pl-6' : 'pr-4 sm:pr-6'}
              >
                <dt className="sr-only">{item.label}</dt>
                <dd className="flex flex-col gap-1">
                  <span className="font-serif text-[min(1.6rem,7vw)] leading-none sm:text-[2rem]">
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
      </div>
    </section>
  );
}
