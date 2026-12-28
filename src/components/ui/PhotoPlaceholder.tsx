import { cn } from '@/lib/cn';

interface PhotoPlaceholderProps {
  label?: string;
  alt: string;
  className?: string;
}

/**
 * Временная заглушка вместо фотографии: «ткань» в фирменных тонах,
 * маленькая иконка ножниц‑контура и подпись. Не выглядит как ошибка.
 */
export function PhotoPlaceholder({ label, alt, className }: PhotoPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        'placeholder-weave @container absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center',
        className,
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 48 48"
        className="size-9 text-cocoa/45"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        {/* Силуэт портновского манекена */}
        <path d="M17 8c2 2 4.2 3 7 3s5-1 7-3" />
        <path d="M17 8c-3 3-4 8-3 13 1 4 0 7-2 11h24c-2-4-3-7-2-11 1-5 0-10-3-13" />
        <path d="M24 32v8M18 42h12" />
        <path d="M14 21h20" strokeDasharray="2 2.4" />
      </svg>
      {label && (
        <span className="hidden font-serif text-lg leading-tight text-cocoa/75 italic @[11rem]:block">
          {label}
        </span>
      )}
      <span className="hidden text-[0.72rem] font-semibold tracking-[0.14em] text-cocoa/55 uppercase @[15rem]:block">
        Фото скоро появится
      </span>
    </div>
  );
}
