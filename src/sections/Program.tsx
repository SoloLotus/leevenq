import { MessagesSquare, Scissors, Sparkles, UserRound } from 'lucide-react';
import { site } from '@/config/site';
import type { ProgramMonth } from '@/config/types';
import { cn } from '@/lib/cn';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SmartImage } from '@/components/ui/SmartImage';

/** Каждая ступень — чуть «плотнее» по тону: от светлого к насыщенному. */
const tones = [
  { card: 'bg-white', node: 'bg-ivory', chip: 'bg-ivory-deep' },
  { card: 'bg-[#fbf3f3]', node: 'bg-blush', chip: 'bg-blush/70' },
  { card: 'bg-[#f6e9e9]', node: 'bg-rose', chip: 'bg-rose/60' },
] as const;

const approachIcons = [Sparkles, UserRound, MessagesSquare];

export function Program() {
  const { program } = site;
  const total = program.months.length;

  return (
    <section id="program" aria-labelledby="program-title" className="py-24 max-sm:py-16 sm:py-32">
      <div className="shell">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="program-title"
            eyebrow="Программа"
            title={program.title}
            lead={program.lead}
          />
          <Reveal className="hidden shrink-0 lg:block">
            <p className="text-right text-sm text-cocoa-soft">
              {total} ступени · от простого к сложному
            </p>
          </Reveal>
        </div>

        <ol className="relative mt-14 grid gap-10 max-sm:mt-10 max-sm:gap-4 lg:mt-20 lg:grid-cols-3 lg:gap-6">
          {/* Линия-«строчка», соединяющая ступени */}
          <span
            aria-hidden="true"
            className="stitch-v absolute top-2 bottom-8 left-[17px] max-sm:hidden lg:hidden"
          />
          <span
            aria-hidden="true"
            className="stitch absolute top-[20px] right-[16%] left-[16%] hidden lg:block"
          />

          {program.months.map((month, index) => (
            <MonthCard key={month.number} month={month} index={index} total={total} />
          ))}
        </ol>

        <Approach />
      </div>
    </section>
  );
}

function MonthCard({ month, index, total }: { month: ProgramMonth; index: number; total: number }) {
  const tone = tones[index % tones.length]!;
  return (
    <Reveal
      as="li"
      delay={index * 120}
      className="relative grid grid-cols-[36px_1fr] gap-3 max-sm:block sm:gap-5 lg:flex lg:flex-col lg:items-center lg:gap-6"
    >
      {/* Узел таймлайна */}
      <span
        aria-hidden="true"
        className={cn(
          'relative z-10 grid size-9 place-items-center rounded-full border border-cocoa/25 font-serif text-lg max-sm:hidden lg:size-10',
          tone.node,
        )}
      >
        {month.number}
      </span>

      <article
        aria-labelledby={`month-${month.number}-title`}
        className={cn(
          'flex h-full w-full flex-col overflow-hidden rounded-[28px] shadow-soft ring-1 ring-line transition-shadow duration-500 hover:shadow-lift',
          tone.card,
        )}
      >
        <div className="flex flex-1 flex-col gap-5 p-7 max-sm:p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[0.78rem] font-semibold tracking-[0.18em] text-cocoa-soft uppercase">
              Месяц {month.number}
            </p>
            <LevelMeter level={index + 1} total={total} label={month.level} chip={tone.chip} />
          </div>
          <h3
            id={`month-${month.number}-title`}
            className="text-[1.85rem] leading-[1.1] sm:text-[2rem]"
          >
            {month.title}
          </h3>
          <ul className="flex flex-col gap-4">
            {month.topics.map((topic) => (
              <li key={topic.title} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.75rem] h-px w-3 shrink-0 bg-cocoa/50" />
                <div>
                  <p className="font-semibold">{topic.title}</p>
                  <p className="text-[0.95rem] text-cocoa-soft">{topic.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex items-start gap-3 border-t border-dashed border-sand pt-5">
            <Scissors aria-hidden="true" className="mt-1 size-4 shrink-0" strokeWidth={1.5} />
            <p className="text-[0.95rem]">
              <span className="font-semibold">Практика: </span>
              {month.practice}
            </p>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

/** «Особенности обучения»: чем школа отличается от курсов по жёсткому плану. */
function Approach() {
  const { approach } = site.program;
  return (
    <Reveal className="mt-10 grid grid-cols-1 overflow-hidden rounded-[28px] bg-white shadow-soft ring-1 ring-line lg:mt-12 lg:grid-cols-12">
      <SmartImage
        photo={approach.image}
        sizes="(min-width: 1024px) 42vw, calc(100vw - 40px)"
        placeholderLabel="Мастерская"
        className="aspect-[4/5] sm:aspect-square lg:col-span-5 lg:aspect-auto lg:h-full"
      />
      <div className="flex flex-col gap-6 p-7 max-sm:p-6 sm:p-10 lg:col-span-7 lg:p-12">
        <p className="eyebrow">{approach.eyebrow}</p>
        <h3 className="text-[2rem] leading-[1.1] max-sm:hyphens-auto sm:text-[2.6rem]">
          {approach.title}
        </h3>
        <p className="max-w-xl text-[1.05rem] text-cocoa-soft">{approach.text}</p>
        <ul className="flex flex-col gap-5 border-t border-line pt-6">
          {approach.points.map((point, i) => {
            const Icon = approachIcons[i % approachIcons.length]!;
            return (
              <li key={point.title} className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-ivory"
                >
                  <Icon className="size-[18px]" strokeWidth={1.4} />
                </span>
                <div className="min-w-0 wrap-break-word max-sm:hyphens-auto">
                  <p className="font-semibold">{point.title}</p>
                  <p className="text-[0.95rem] text-cocoa-soft">{point.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Reveal>
  );
}

function LevelMeter({
  level,
  total,
  label,
  chip,
}: {
  level: number;
  total: number;
  label: string;
  chip: string;
}) {
  return (
    <span
      className={cn('inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.8rem]', chip)}
    >
      <span aria-hidden="true" className="flex gap-0.5">
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className={cn('h-2.5 w-1 rounded-full', i < level ? 'bg-cocoa' : 'bg-cocoa/20')}
          />
        ))}
      </span>
      {label}
    </span>
  );
}
