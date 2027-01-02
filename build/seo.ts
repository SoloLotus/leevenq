/**
 * SEO из единого конфига: метатеги, JSON‑LD, sitemap.xml и robots.txt
 * генерируются при сборке из src/config/site.ts — дублировать данные
 * в index.html не нужно.
 */
import type { Plugin } from 'vite';
import { site } from '../src/config/site.ts';
import { HERO_SIZES, srcSetFor } from '../src/lib/images.ts';

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Путь считается от site.url вместе с папкой (например, /leevenq/ на GitHub Pages).
const absolute = (path: string) =>
  new URL(path.replace(/^\//, ''), site.url.replace(/\/?$/, '/')).toString();

export function buildJsonLd() {
  const phoneDigits = site.contacts.whatsapp.replace(/\D/g, '');
  const sameAs = [site.contacts.instagram, site.contacts.telegram].filter(Boolean);
  const organizationId = `${absolute('/')}#school`;

  const organization = {
    '@type': 'EducationalOrganization',
    '@id': organizationId,
    name: site.brand.fullName,
    description: site.seo.description,
    url: absolute('/'),
    image: absolute(site.seo.ogImage),
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.contacts.city,
      addressRegion: site.contacts.region,
      addressCountry: 'RU',
      ...(site.contacts.address
        ? {
            streetAddress: [site.contacts.address, site.contacts.addressNote]
              .filter(Boolean)
              .join(', '),
          }
        : {}),
    },
    ...(phoneDigits ? { telephone: `+${phoneDigits}` } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };

  const course = {
    '@type': 'Course',
    name: 'Курс кройки и шитья с нуля',
    description: `${site.program.lead} ${site.program.months.map((m) => `Месяц ${m.number}: ${m.title}.`).join(' ')}`,
    inLanguage: 'ru',
    provider: { '@id': organizationId },
    offers: {
      '@type': 'Offer',
      category: 'Paid',
      priceCurrency: site.course.currency,
      price: site.course.pricePerMonth,
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: site.course.pricePerMonth,
        priceCurrency: site.course.currency,
        unitText: 'месяц',
      },
    },
    hasCourseInstance: site.course.shifts.map((shift) => ({
      '@type': 'CourseInstance',
      name: shift.label,
      courseMode: 'Onsite',
      location: organization.address,
      courseSchedule: {
        '@type': 'Schedule',
        duration: `P${site.course.durationMonths}M`,
        repeatFrequency: 'Daily',
        byDay: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(
          (d) => `https://schema.org/${d}`,
        ),
        startTime: shift.time.split('–')[0],
        endTime: shift.time.split('–')[1],
      },
    })),
  };

  const faq = {
    '@type': 'FAQPage',
    mainEntity: site.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return { '@context': 'https://schema.org', '@graph': [organization, course, faq] };
}

export function buildHeadTags(): string {
  const { seo, brand } = site;
  const url = absolute('/');
  const image = absolute(seo.ogImage);
  const tags = [
    ...(site.hideFromSearch ? ['<meta name="robots" content="noindex" />'] : []),
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`,
    `<meta name="keywords" content="${escapeHtml(seo.keywords)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="ru_RU" />`,
    `<meta property="og:site_name" content="${escapeHtml(brand.fullName)}" />`,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(buildJsonLd()).replace(/</g, '\\u003c')}</script>`,
  ];
  return tags.join('\n    ');
}

/** Шрифты первого экрана — скачиваются сразу, чтобы заголовок не «мигал». */
const CRITICAL_FONTS =
  /(manrope-cyrillic-wght-normal|cormorant-garamond-cyrillic-(500-normal|400-italic))[^/]*\.woff2$/;

/** <link rel="preload"> для главного фото и шрифтов первого экрана. */
export function buildPreloadTags(base: string, files: string[]): string {
  const resolve = (path: string) => base + path.replace(/^\//, '');
  const hero = srcSetFor(site.hero.image, 'avif', resolve);
  const tags = files
    .filter((file) => CRITICAL_FONTS.test(file))
    .map(
      (file) =>
        `<link rel="preload" as="font" type="font/woff2" crossorigin href="${base}${file}" />`,
    );
  if (hero) {
    tags.unshift(
      `<link rel="preload" as="image" type="image/avif" imagesrcset="${hero}" imagesizes="${HERO_SIZES}" fetchpriority="high" />`,
    );
  }
  return tags.join('\n    ');
}

/** Vite‑плагин: вставляет SEO‑теги и создаёт sitemap.xml / robots.txt. */
export function seoPlugin(): Plugin {
  let base = '/';
  return {
    name: 'leevenq-seo',
    configResolved(config) {
      base = config.base;
    },
    transformIndexHtml(html, context) {
      const preload = buildPreloadTags(base, Object.keys(context.bundle ?? {}));
      return html.replace('<!--SEO-->', `${buildHeadTags()}\n    ${preload}`);
    },
    generateBundle() {
      if (new URL(site.url).hostname.endsWith('.example')) {
        this.warn(
          'В src/config/site.ts стоит адрес-заглушка (url). Перед публикацией укажите свой домен.',
        );
      }
      const url = absolute('/');
      const today = new Date().toISOString().slice(0, 10);
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${url}</loc><lastmod>${today}</lastmod><priority>1.0</priority></url>\n</urlset>\n`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${absolute('/sitemap.xml')}\n`,
      });
    },
  };
}
