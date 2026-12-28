/**
 * Статическая генерация (SSG): рендерит React‑приложение в HTML на этапе
 * сборки и вставляет результат в dist/index.html.
 *
 * Зачем: текст страницы виден сразу, ещё до загрузки JavaScript —
 * быстрее первая отрисовка, лучше SEO (Яндекс/Google получают готовый HTML).
 */
import { readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const indexPath = `${root}dist/index.html`;
const serverEntry = pathToFileURL(`${root}dist-ssr/entry-server.js`).href;

const { render } = await import(serverEntry);
const template = await readFile(indexPath, 'utf8');
const placeholder = '<div id="root"></div>';

if (!template.includes(placeholder)) {
  throw new Error('prerender: в dist/index.html не найден <div id="root"></div>');
}

let html = template.replace(placeholder, `<div id="root">${render()}</div>`);

// Встраиваем CSS прямо в HTML: стилей немного (~15 КБ в gzip), а лишний
// блокирующий запрос заметно задерживает первую отрисовку на мобильных.
const linkRe = /<link rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/g;
for (const [tag, href] of [...html.matchAll(linkRe)]) {
  const fileUrl = href.replace(/^(\.\/|\/)/, '').replace(/^.*?(assets\/)/, '$1');
  let css = await readFile(`${root}dist/${fileUrl}`, 'utf8');
  const dir = href.slice(0, href.lastIndexOf('/'));
  // Относительные url(...) в CSS считались от файла стилей — пересчитываем от HTML.
  // Трогаем только ссылки на файлы (шрифты, картинки), не data:-URI и не #id.
  css = css.replace(
    /url\((['"]?)(?!\/|data:|https?:|#|%23)(?:\.\/)?([^'")]+\.(?:woff2?|ttf|otf|png|jpe?g|webp|gif|svg))\1\)/g,
    (_, quote, file) => `url(${quote}${dir}/${file}${quote})`,
  );
  html = html.replace(tag, () => `<style>${css}</style>`);
}
await writeFile(indexPath, html);
await rm(`${root}dist-ssr`, { recursive: true, force: true });

console.log(`✓ prerendered dist/index.html (${(html.length / 1024).toFixed(1)} kB)`);

// Страница 404 копируется из public/ как есть, поэтому ссылку «На главную» ведём в папку сайта.
const notFoundPath = `${root}dist/404.html`;
const notFound = await readFile(notFoundPath, 'utf8');
await writeFile(
  notFoundPath,
  notFound.replace('href="/"', () => `href="${process.env.BASE_PATH ?? '/'}"`),
);
