import { site } from '@/config/site';
import { plural } from '@/lib/format';
import { Reveal } from '@/components/ui/Reveal';
import { SmartImage } from '@/components/ui/SmartImage';

export function About() {
  const { about, brand } = site;
  const years = brand.foundedYearsAgo;

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="bg-white py-24 max-sm:py-16 sm:py-32"
    >
      <div className="shell grid grid-cols-1 items-center gap-16 max-sm:gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="order-2 lg:order-1 lg:col-span-6">
          <div className="relative mx-auto max-w-md lg:mx-0 lg:mr-10 lg:max-w-none">
            <SmartImage
              photo={about.image}
              sizes="(min-width: 1024px) 40vw, (min-width: 640px) 448px, calc(100vw - 40px)"
              placeholderLabel="Занятие в мастерской"
              className="aspect-[3/4] rounded-[28px] shadow-soft"
            />
            <div className="absolute -right-2 -bottom-6 rounded-[22px] bg-blush px-6 py-5 text-center shadow-lift sm:-right-8">
              <p className="font-serif text-6xl leading-none">{years}</p>
              <p className="mt-2 text-[0.82rem] leading-snug text-cocoa-soft">
                {plural(years, ['год', 'года', 'лет'])} учим шить
              </p>
            </div>
          </div>
        </Reveal>

        <div className="order-1 flex flex-col gap-8 lg:order-2 lg:col-span-6 lg:pl-8">
          <Reveal className="flex flex-col gap-5">
            <p className="eyebrow">О школе</p>
            <h2
              id="about-title"
              className="text-[2.35rem] leading-[1.05] sm:text-5xl lg:text-[3.4rem]"
            >
              {about.title}
            </h2>
            <p className="text-[1.08rem] text-cocoa-soft">{about.text}</p>
          </Reveal>

          <Reveal as="ul" delay={120} className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {about.points.map((point) => (
              <li key={point.title} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="mt-[0.55rem] size-2 shrink-0 rotate-45 border border-cocoa/60"
                />
                <div>
                  <p className="font-semibold">{point.title}</p>
                  <p className="text-[0.95rem] text-cocoa-soft">{point.text}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
