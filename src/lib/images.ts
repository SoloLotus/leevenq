import type { Photo } from '../config/types.ts';

/** Ширины уменьшенных копий — такие же, как в scripts/images.mjs. */
const VARIANT_WIDTHS = [360, 480, 640, 800];

export type ImageFormat = 'avif' | 'webp';

/** Ширина главного фото на разных экранах — нужна и странице, и preload в <head>. */
export const HERO_SIZES = '(min-width: 1024px) 40vw, (min-width: 640px) 460px, calc(100vw - 40px)';

/** Фото школы из /public/images/school (готовятся командой `npm run images`). */
export function photo(name: string, [width, height]: [number, number], alt: string): Photo {
  return { src: `/images/school/${name}.webp`, alt, width, height, responsive: true };
}

/** Все файлы одного фото в нужном формате: [путь, ширина]. */
export function variantsFor({ src, width }: Photo, format: ImageFormat): [string, number][] {
  if (!src || !width) return [];
  const base = src.replace(/\.webp$/, '');
  const smaller = VARIANT_WIDTHS.filter((w) => w < width * 0.92);
  return [
    ...smaller.map((w): [string, number] => [`${base}-${w}.${format}`, w]),
    [`${base}.${format}`, width],
  ];
}

/** srcset из всех размеров; для фото, не прошедших `npm run images`, — только сам файл. */
export function srcSetFor(
  photo: Photo,
  format: ImageFormat,
  resolve: (path: string) => string,
): string | undefined {
  if (!photo.responsive) return undefined;
  return variantsFor(photo, format)
    .map(([path, w]) => `${resolve(path)} ${w}w`)
    .join(', ');
}
