import { describe, expect, it } from 'vitest';
import { site } from '../src/config/site.ts';
import { buildHeadTags, buildJsonLd } from './seo.ts';

describe('SEO', () => {
  it('generates head tags from the site config', () => {
    const html = buildHeadTags();
    expect(html).toContain(`<title>${site.seo.title}</title>`);
    expect(html).toContain('property="og:locale" content="ru_RU"');
    expect(html).toContain('application/ld+json');
  });

  it('describes the school, the course price and the FAQ in JSON-LD', () => {
    const graph = buildJsonLd()['@graph'] as Array<Record<string, unknown>>;
    const types = graph.map((node) => node['@type']);
    expect(types).toEqual(['EducationalOrganization', 'Course', 'FAQPage']);

    const course = graph[1] as { offers: { price: number; priceCurrency: string } };
    expect(course.offers.price).toBe(site.course.pricePerMonth);
    expect(course.offers.priceCurrency).toBe('RUB');

    const faq = graph[2] as { mainEntity: unknown[] };
    expect(faq.mainEntity).toHaveLength(site.faq.items.length);
  });
});
