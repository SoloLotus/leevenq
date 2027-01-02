import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'secondary' | 'light' | 'outlineLight' | 'ghost';
type Size = 'md' | 'lg';

interface BaseProps {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconPosition?: 'start' | 'end';
  className?: string;
  children: ReactNode;
}

type AsButton = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type AsLink = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export type ButtonProps = AsButton | AsLink;

const variants: Record<Variant, string> = {
  primary:
    'bg-cocoa text-ivory shadow-[0_10px_30px_-14px_rgb(85_71_73/0.6)] hover:bg-cocoa-deep hover:shadow-[0_14px_34px_-14px_rgb(85_71_73/0.7)]',
  secondary:
    'border border-cocoa/25 bg-transparent text-cocoa hover:border-cocoa/60 hover:bg-white/60',
  light: 'bg-ivory text-cocoa hover:bg-white',
  outlineLight: 'border border-ivory/35 text-ivory hover:border-ivory/70 hover:bg-ivory/10',
  ghost: 'text-cocoa underline-offset-4 hover:underline',
};

const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-[0.92rem]',
  // На телефоне подпись переносится, если у посетителя крупный шрифт, а не обрезается.
  lg: 'h-13 px-7 text-[0.98rem] max-sm:h-auto max-sm:min-h-13 max-sm:py-3 max-sm:text-center max-sm:whitespace-normal',
};

/** Кнопка или ссылка в виде кнопки — один компонент, один стиль. */
export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    icon,
    iconPosition = 'end',
    className,
    children,
    ...rest
  } = props;

  const classes = cn(
    'group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full font-semibold tracking-[0.01em] whitespace-nowrap',
    'transition-[background-color,box-shadow,border-color,transform,color] duration-300 ease-(--ease-soft)',
    'active:translate-y-px disabled:pointer-events-none disabled:opacity-60',
    variant !== 'ghost' && sizes[size],
    variants[variant],
    className,
  );

  const content = (
    <>
      {icon && iconPosition === 'start' && <span aria-hidden="true">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'end' && (
        <span
          aria-hidden="true"
          className="transition-transform duration-300 ease-(--ease-soft) group-hover:translate-x-0.5"
        >
          {icon}
        </span>
      )}
    </>
  );

  if (typeof rest.href === 'string') {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={classes} {...anchorProps}>
        {content}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type="button" className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
