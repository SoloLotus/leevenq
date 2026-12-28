/**
 * Плавно прокручивает к секции и обновляет адрес (#id) без «прыжка».
 * Нужна там, где обычная якорная ссылка срабатывает до закрытия
 * мобильного меню (пока прокрутка страницы ещё заблокирована).
 */
export function scrollToSection(id: string): void {
  const target = document.getElementById(id);
  if (!target) return;
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  try {
    history.replaceState(null, '', `#${id}`);
  } catch {
    /* в песочнице history может быть недоступен — это не критично */
  }
}
