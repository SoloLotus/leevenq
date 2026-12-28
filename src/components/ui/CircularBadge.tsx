import { useId } from 'react';
import { cn } from '@/lib/cn';

interface CircularBadgeProps {
  text: string;
  className?: string;
}

/** Круглая «бирка» с текстом по окружности — как этикетка ателье. */
export function CircularBadge({ text, className }: CircularBadgeProps) {
  const pathId = useId();
  return (
    <div aria-hidden="true" className={cn('rounded-full bg-ivory shadow-soft', className)}>
      <svg
        viewBox="0 0 120 120"
        className="size-full motion-safe:animate-[spin_40s_linear_infinite]"
      >
        <defs>
          <path id={pathId} d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
        </defs>
        <text className="fill-cocoa font-sans text-[9.4px] font-semibold tracking-[0.18em] uppercase">
          <textPath href={`#${pathId}`} textLength="272">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 grid place-items-center font-serif text-3xl text-cocoa italic">
        l
      </span>
    </div>
  );
}
