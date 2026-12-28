import type { CSSProperties, ElementType, ReactNode } from 'react';
import { useReveal } from '@/hooks/useReveal';
import { cn } from '@/lib/cn';

interface RevealProps {
  as?: ElementType;
  /** Задержка появления в миллисекундах — для «каскада» карточек. */
  delay?: number;
  className?: string;
  children: ReactNode;
}

/**
 * Мягкое появление блока при прокрутке. Без JS‑анимационных библиотек:
 * IntersectionObserver + CSS‑keyframes. Учитывает prefers-reduced-motion.
 */
export function Reveal({ as: Tag = 'div', delay = 0, className, children }: RevealProps) {
  const { ref, state } = useReveal<HTMLElement>();
  const style: CSSProperties | undefined = delay ? { animationDelay: `${delay}ms` } : undefined;

  return (
    <Tag
      ref={ref}
      style={style}
      className={cn(
        state === 'hidden' && 'opacity-0 motion-reduce:opacity-100',
        state === 'shown' && 'animate-fade-up',
        className,
      )}
    >
      {children}
    </Tag>
  );
}
