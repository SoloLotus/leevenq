import { useCallback, useState } from 'react';
import type { Photo } from '@/config/types';
import { srcSetFor } from '@/lib/images';
import { withBase } from '@/lib/url';
import { cn } from '@/lib/cn';
import { PhotoPlaceholder } from './PhotoPlaceholder';

interface SmartImageProps {
  photo: Photo;
  /** Подсказка браузеру, какой ширины будет картинка на экране. */
  sizes?: string;
  /** Для первого экрана: грузить сразу и с высоким приоритетом. */
  priority?: boolean;
  /** Грузить сразу, но без повышенного приоритета. */
  eager?: boolean;
  /** Плавно проявлять после загрузки. false — показать, не дожидаясь JavaScript. */
  fade?: boolean;
  /** Подпись на заглушке, если фото нет или оно не загрузилось. */
  placeholderLabel?: string;
  className?: string;
  imgClassName?: string;
  /** 'contain' — показать фото целиком (просмотр), 'cover' — заполнить рамку. */
  fit?: 'cover' | 'contain';
  /** Фон, который виден, пока фото загружается. */
  surfaceClassName?: string;
}

/** idle — в готовом HTML, JavaScript ещё не подключился: картинка должна быть видна. */
type Status = 'idle' | 'loading' | 'loaded' | 'error';

/**
 * Картинка, которая никогда не выглядит «сломанной»:
 * — AVIF/WebP нескольких размеров и lazy‑loading;
 * — плавное проявление после загрузки;
 * — если фото не задано или не загрузилось — аккуратная заглушка в стиле бренда.
 */
export function SmartImage({
  photo,
  sizes = '100vw',
  priority = false,
  eager = false,
  fade = true,
  placeholderLabel,
  className,
  imgClassName,
  fit = 'cover',
  surfaceClassName = 'bg-blush',
}: SmartImageProps) {
  const [status, setStatus] = useState<Status>(photo.src ? 'idle' : 'error');

  // Картинка может оказаться уже в кэше до того, как React повесит onLoad.
  const imgRef = useCallback((node: HTMLImageElement | null) => {
    if (!node) return;
    if (!node.complete) setStatus('loading');
    else setStatus(node.naturalWidth > 0 ? 'loaded' : 'error');
  }, []);

  const showPlaceholder = !photo.src || status === 'error';
  const src = photo.src ? withBase(photo.src) : null;
  const webpSet = srcSetFor(photo, 'webp', withBase);
  const avifSet = srcSetFor(photo, 'avif', withBase);

  return (
    <div className={cn('relative overflow-hidden', surfaceClassName, className)}>
      {showPlaceholder ? (
        <PhotoPlaceholder label={placeholderLabel} alt={photo.alt} />
      ) : (
        src && (
          <picture className="contents">
            {avifSet && <source type="image/avif" srcSet={avifSet} sizes={sizes} />}
            <img
              ref={imgRef}
              src={src}
              srcSet={webpSet}
              sizes={webpSet ? sizes : undefined}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              loading={priority || eager ? 'eager' : 'lazy'}
              decoding={priority ? 'sync' : 'async'}
              fetchPriority={priority ? 'high' : 'auto'}
              onLoad={() => setStatus('loaded')}
              onError={() => setStatus('error')}
              style={{ objectPosition: photo.position }}
              className={cn(
                'absolute inset-0 size-full',
                fit === 'contain' ? 'object-contain' : 'object-cover',
                fade && status === 'loading'
                  ? 'opacity-0'
                  : 'opacity-100 transition-opacity duration-700 ease-(--ease-soft)',
                imgClassName,
              )}
            />
          </picture>
        )
      )}
    </div>
  );
}
