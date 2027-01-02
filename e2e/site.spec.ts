import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('renders the Russian landing page with SEO metadata', async ({ page }) => {
  await expect(page).toHaveTitle(/leevenq school/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Научитесь создавать одежду своими руками',
  );
  const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(jsonLd ?? '{}')['@graph']).toHaveLength(3);
});

test('has no horizontal overflow', async ({ page }) => {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test('throws no JavaScript errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.reload();
  await page.mouse.wheel(0, 4000);
  await page.waitForTimeout(500);
  expect(errors).toEqual([]);
});

test('navigation scrolls to sections', async ({ page, isMobile }) => {
  if (isMobile) {
    await page.getByRole('button', { name: 'Открыть меню' }).click();
    const menu = page.getByRole('dialog', { name: 'Меню' });
    await expect(menu).toBeVisible();
    await menu.getByRole('link', { name: 'Программа обучения' }).click();
    await expect(menu).toBeHidden();
  } else {
    await page
      .getByRole('navigation', { name: 'Основная навигация' })
      .getByRole('link', { name: 'Программа обучения' })
      .click();
  }
  await expect(page.locator('#program')).toBeInViewport();
  await expect(page).toHaveURL(/#program$/);
});

test('FAQ accordion toggles answers', async ({ page }) => {
  const question = page.getByRole('button', { name: 'Сколько стоит курс?' });
  await question.scrollIntoViewIfNeeded();
  await question.click();
  await expect(question).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('region', { name: 'Сколько стоит курс?' })).toContainText('10');
});

test('gallery lightbox opens, navigates and closes', async ({ page }) => {
  await page.locator('#gallery').scrollIntoViewIfNeeded();
  await page
    .getByRole('button', { name: /^Открыть фото/ })
    .first()
    .click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText('1 /');
  // В просмотре фото видно целиком: платья не обрезаются.
  await expect(dialog.locator('img')).toHaveCSS('object-fit', 'contain');
  await page.keyboard.press('ArrowRight');
  await expect(dialog).toContainText('2 /');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
});

test('reviews stay compact until the button is pressed', async ({ page }) => {
  const list = page.locator('#reviews-list');
  const height = async () => (await list.boundingBox())!.height;
  await list.scrollIntoViewIfNeeded();
  expect(await height()).toBeLessThanOrEqual(417);
  await page.getByRole('button', { name: /^Читать все отзывы/ }).click();
  expect(await height()).toBeGreaterThan(800);
  await page.getByRole('button', { name: 'Свернуть отзывы' }).click();
  expect(await height()).toBeLessThanOrEqual(417);
  await expect(page.locator('#reviews-title')).toBeInViewport();
});

test('enroll buttons and the contact card open WhatsApp with a ready message', async ({ page }) => {
  const links = [
    page.locator('#home').getByRole('link', { name: 'Записаться на обучение' }),
    page.locator('#course').getByRole('link', { name: 'Записаться на курс' }),
    page.locator('#contact').getByRole('link', { name: 'Написать в WhatsApp' }),
  ];
  for (const link of links) {
    const url = new URL((await link.getAttribute('href'))!);
    expect(url.hostname).toBe('wa.me');
    expect(url.searchParams.get('text')).toContain('по поводу курсов шитья');
    await expect(link).toHaveAttribute('target', '_blank');
  }
});

test('has no detectable accessibility violations (axe-core, WCAG 2.1 AA)', async ({ page }) => {
  const { default: AxeBuilder } = await import('@axe-core/playwright');
  // Прокручиваем страницу, чтобы все блоки проявились после анимации.
  for (let y = 0; y < 20000; y += 600) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(30);
  }
  await page.waitForTimeout(1200);
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  const summary = results.violations.map((v) => `${v.id}: ${v.nodes.length} × ${v.help}`);
  expect(summary).toEqual([]);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('content is prerendered into static HTML (SSG)', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByText('Сколько стоит курс?')).toBeAttached();
    await expect(page.getByRole('heading', { name: 'Работы наших учениц' })).toBeVisible();
    // Без JavaScript отзывы не свёрнуты: все читаются целиком.
    await expect(page.locator('#reviews blockquote').last()).toBeVisible();
    expect((await page.locator('#reviews-list').boundingBox())!.height).toBeGreaterThan(800);
  });
});

test('decorative paper texture survives CSS inlining', async ({ page }) => {
  // Регрессия: при встраивании CSS ссылка url(#n) внутри SVG-фильтра
  // не должна переписываться на путь к файлу.
  const texture = await page.evaluate(
    () => getComputedStyle(document.querySelector('#course')!, '::after').backgroundImage,
  );
  expect(texture).toContain('data:image/svg+xml');
  expect(texture).not.toContain('assets/%23');
});

test('every photo on the page loads', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.getByRole('button', { name: /^Показать все фото/ }).click();
  // Только видимые: часть фото на первом экране телефона намеренно скрыта.
  const images = page.locator('main img:visible');
  await expect(images.first()).toBeVisible();
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
  }
});
