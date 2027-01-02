import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: 'start' | 'center';
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  align = 'start',
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        'flex max-w-2xl flex-col gap-5',
        align === 'center' && 'mx-auto items-center text-center',
        className,
      )}
    >
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="text-[2.35rem] leading-[1.05] sm:text-5xl lg:text-[3.4rem]">
        {title}
      </h2>
      {lead && <p className="max-w-xl text-[1.05rem] text-cocoa-soft">{lead}</p>}
    </Reveal>
  );
}
