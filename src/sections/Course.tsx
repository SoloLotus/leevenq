import { ArrowRight, CalendarDays, Check, Clock, Info } from 'lucide-react';
import { site } from '@/config/site';
import { formatNumber, formatPrice, plural } from '@/lib/format';
import { whatsappProps } from '@/lib/contacts';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function Course() {
  const { course } = site;
  const months = course.durationMonths;
  const monthsWord = plural(months, ['месяц', 'месяца', 'месяцев']);
  const total = course.pricePerMonth * months;

  return (
    <section
      id="course"
      aria-labelledby="course-title"
      className="grain relative bg-ivory-deep py-24 max-sm:py-16 sm:py-32"
    >
      <div className="shell">
        <SectionHeading id="course-title" eyebrow="Курс" title={course.title} lead={course.lead} />

        <div className="mt-14 grid grid-cols-1 gap-6 max-sm:mt-10 max-sm:gap-4 lg:mt-16 lg:grid-cols-12">
          {/* Стоимость и длительность */}
          <Reveal className="relative flex flex-col overflow-hidden rounded-[28px] bg-cocoa p-8 text-ivory shadow-lift max-sm:p-6 max-sm:pt-8 sm:p-10 lg:col-span-5">
            <div
              aria-hidden="true"
              className="tape-ticks absolute inset-x-0 top-0 h-3 opacity-60 invert"
            />
            <p className="text-[0.78rem] font-semibold tracking-[0.18em] text-ivory/70 uppercase">
              Стоимость обучения
            </p>
            <p className="mt-6 flex flex-wrap items-baseline gap-x-3 font-serif">
              <span className="text-[min(4.2rem,21vw)] leading-none sm:text-[5rem]">
                {formatNumber(course.pricePerMonth)}
              </span>
              <span className="text-2xl text-ivory/80">₽ / месяц</span>
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-ivory/15 pt-8 max-sm:mt-6 max-sm:grid-cols-[repeat(auto-fit,minmax(min(100%,6rem),1fr))] max-sm:pt-6">
              <div>
                <dt className="text-sm text-ivory/65">Длительность</dt>
                <dd className="mt-1 font-serif text-3xl">
                  {months} {monthsWord}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-ivory/65">Весь курс</dt>
                <dd className="mt-1 font-serif text-3xl whitespace-nowrap">{formatPrice(total)}</dd>
              </div>
            </dl>

            <div className="mt-auto pt-10 max-sm:pt-7">
              <Button
                {...whatsappProps}
                variant="light"
                size="lg"
                className="w-full sm:w-auto"
                icon={<ArrowRight className="size-4" />}
              >
                Записаться на курс
              </Button>
            </div>
          </Reveal>

          {/* Что входит */}
          <Reveal
            delay={100}
            className="flex flex-col rounded-[28px] bg-white p-8 shadow-soft max-sm:p-6 sm:p-10 lg:col-span-7"
          >
            <h3 className="text-[1.9rem] leading-tight">Что важно знать</h3>
            <ul className="mt-6 mb-2 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {course.facts.map((fact) => (
                <li key={fact} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-blush"
                  >
                    <Check className="size-3.5" strokeWidth={2} />
                  </span>
                  <span className="text-[0.98rem]">{fact}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 flex items-start gap-3 rounded-2xl border border-dashed border-sand bg-ivory/50 px-5 py-4 text-[0.95rem] text-cocoa-soft lg:mt-auto">
              <Info aria-hidden="true" className="mt-1 size-4 shrink-0" strokeWidth={1.5} />
              <span>{course.materialsNote}</span>
            </p>
          </Reveal>

          {/* Расписание */}
          <Reveal
            delay={150}
            className="grid gap-6 rounded-[28px] bg-white p-8 shadow-soft max-sm:gap-3 max-sm:p-6 min-[360px]:max-sm:grid-cols-[repeat(auto-fit,minmax(min(100%,7.5rem),1fr))] sm:p-10 md:grid-cols-[1.1fr_1fr_1fr] md:items-center lg:col-span-12"
          >
            <div className="flex flex-col gap-3 min-[360px]:max-sm:col-span-full">
              <h3 className="text-[1.9rem] leading-tight">Расписание</h3>
              <p className="inline-flex items-start gap-2 text-[0.95rem]">
                <CalendarDays
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-cocoa-soft"
                  strokeWidth={1.5}
                />
                <span>
                  {course.studyDays}
                  <span className="block text-cocoa-soft">{course.daysOff}</span>
                </span>
              </p>
            </div>
            {course.shifts.map((shift) => (
              <div
                key={shift.id}
                className="rounded-2xl border border-line bg-ivory/60 p-5 max-sm:px-3 max-sm:py-4"
              >
                <p className="text-sm text-cocoa-soft">{shift.label}</p>
                <p className="mt-1 inline-flex items-center gap-2.5 font-serif text-[1.9rem] leading-none whitespace-nowrap max-sm:text-[1.45rem]">
                  <Clock
                    aria-hidden="true"
                    className="size-4 text-cocoa-soft min-[360px]:max-sm:hidden"
                    strokeWidth={1.5}
                  />
                  {shift.time}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
