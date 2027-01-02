/**
 * Подготовка фото для сайта: `npm run images`.
 *
 * Берёт оригиналы из /photos и кладёт в /public/images/school:
 *   имя.avif, имя.webp              — полный размер;
 *   имя-360.avif, имя-360.webp …    — копии поменьше для телефонов.
 * AVIF легче при том же качестве, WebP — запасной вариант для старых устройств.
 * Если добавляете новые ширины, поменяйте и VARIANT_WIDTHS в src/lib/images.ts.
 */
import { mkdir, readdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('..', import.meta.url));
const from = `${root}photos/`;
const to = `${root}public/images/school/`;
const VARIANT_WIDTHS = [360, 480, 640, 800];

await mkdir(to, { recursive: true });
const masters = (await readdir(from)).filter((f) => /\.(webp|jpe?g|png|tiff?)$/i.test(f));

// Убираем прежние результаты, чтобы не копились файлы удалённых фото.
for (const file of await readdir(to)) {
  if (/\.(avif|webp)$/.test(file)) await rm(to + file);
}

for (const file of masters) {
  const name = file.replace(/\.[^.]+$/, '');
  // rotate() учитывает ориентацию с телефона; метаданные (в т. ч. геометка) не переносятся.
  const image = sharp(from + file).rotate();
  const { width, height, orientation = 1 } = await sharp(from + file).metadata();
  const full = orientation >= 5 ? height : width;
  const widths = [...VARIANT_WIDTHS.filter((w) => w < full * 0.92), full];

  for (const w of widths) {
    const out = `${to}${name}${w === full ? '' : `-${w}`}`;
    const resized = image.clone().resize({ width: w });
    await resized.clone().avif({ quality: 65, effort: 6 }).toFile(`${out}.avif`);
    await resized.clone().webp({ quality: 81, effort: 6 }).toFile(`${out}.webp`);
  }
  console.log(`✓ ${name}: ${widths.join(', ')}`);
}
