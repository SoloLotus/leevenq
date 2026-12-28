import { describe, expect, it } from 'vitest';
import { site } from '@/config/site';
import type { Photo } from '@/config/types';
import { photo, srcSetFor, variantsFor } from './images';

// Только список имён файлов (сами картинки не загружаются).
const files = Object.keys(import.meta.glob('../../public/images/school/*.{avif,webp}')).map(
  (path) => path.replace('../../public', ''),
);

const allPhotos: Photo[] = [
  site.hero.image,
  site.hero.detailImage,
  site.about.image,
  site.program.approach.image,
  ...site.gallery.items,
];

describe('school photos', () => {
  it('offers several sizes, skipping ones close to the original width', () => {
    expect(srcSetFor(photo('a', [815, 1086], 'x'), 'avif', (p) => p)).toBe(
      '/images/school/a-360.avif 360w, /images/school/a-480.avif 480w, ' +
        '/images/school/a-640.avif 640w, /images/school/a.avif 815w',
    );
  });

  it('every size of every photo exists in /public — run `npm run images` if not', () => {
    const paths = allPhotos.flatMap((p) =>
      (['avif', 'webp'] as const).flatMap((format) => variantsFor(p, format).map(([file]) => file)),
    );
    expect(paths.length).toBeGreaterThan(allPhotos.length * 2);
    expect(paths.filter((p) => !files.includes(p))).toEqual([]);
  });
});
