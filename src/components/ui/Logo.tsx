import { site } from '@/config/site';
import { cn } from '@/lib/cn';

interface LogoProps {
  tone?: 'dark' | 'light';
  className?: string;
}

/** Текстовый логотип: «leevenq» строчными + подпись «ШКОЛА ШИТЬЯ». */
export function Logo({ tone = 'dark', className }: LogoProps) {
  return (
    <span className={cn('inline-flex flex-col leading-none', className)}>
      <span
        className={cn(
          'font-serif text-[1.9rem] font-medium tracking-[-0.01em] italic',
          tone === 'dark' ? 'text-cocoa' : 'text-ivory',
        )}
      >
        {site.brand.name}
      </span>
      <span
        className={cn(
          'mt-1 pl-0.5 text-[0.6rem] font-semibold tracking-[0.34em] uppercase',
          tone === 'dark' ? 'text-cocoa-soft' : 'text-ivory/70',
        )}
      >
        {site.brand.tagline}
      </span>
    </span>
  );
}
