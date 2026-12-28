import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderToString } from 'react-dom/server';
import { hydrateRoot } from 'react-dom/client';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Reveal } from '@/components/ui/Reveal';
import { Gallery } from '@/sections/Gallery';

describe('страница не ломается в реальной жизни', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('готовый HTML, собранный в прошлом году, оживает без ошибок и показывает новый год', async () => {
    const container = document.body.appendChild(document.createElement('div'));
    container.innerHTML = renderToString(<Footer />);
    const nextYear = import.meta.env.BUILD_YEAR + 1;
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(nextYear, 0, 2));

    const onRecoverableError = vi.fn();
    const root = await act(async () => hydrateRoot(container, <Footer />, { onRecoverableError }));
    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(container).toHaveTextContent(`© ${nextYear}`);
    act(() => root.unmount());
    container.remove();
  });

  it('в готовом HTML ничего не спрятано: без JavaScript всё видно', () => {
    const html = renderToString(
      <>
        <Reveal>Текст</Reveal>
        <Gallery />
      </>,
    );
    expect(html).not.toContain('opacity-0 motion-reduce');
    const images = html.match(/<img[^>]*>/g) ?? [];
    expect(images.length).toBeGreaterThan(0);
    for (const img of images) expect(img).not.toMatch(/class="[^"]*(?<![:\w-])opacity-0/);
  });

  it('кнопка «Назад» закрывает просмотр фото, а не уводит с сайта', async () => {
    const user = userEvent.setup();
    const push = vi.spyOn(history, 'pushState');
    render(<Gallery />);
    await user.click(screen.getAllByRole('button', { name: /^Открыть фото/ })[0]!);
    await screen.findByRole('dialog');
    expect(push).toHaveBeenCalledTimes(1);

    // Настоящий шаг назад по истории — ровно то, что делает кнопка телефона.
    act(() => history.back());
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('после закрытия крестиком убирает лишнюю запись из истории', async () => {
    const user = userEvent.setup();
    const back = vi.spyOn(history, 'back');
    render(<Gallery />);
    await user.click(screen.getAllByRole('button', { name: /^Открыть фото/ })[0]!);
    await screen.findByRole('dialog');
    await user.click(screen.getByRole('button', { name: 'Закрыть просмотр' }));
    await waitFor(() => expect(back).toHaveBeenCalledTimes(1));
  });

  it('меню закрывается, когда экран становится широким, и прокрутка возвращается', async () => {
    let widen = () => {};
    let wide = false;
    vi.spyOn(window, 'matchMedia').mockImplementation(
      (query: string) =>
        ({
          get matches() {
            return wide;
          },
          media: query,
          addEventListener: (_: string, listener: () => void) => {
            widen = () => {
              wide = true;
              listener();
            };
          },
          removeEventListener: () => {},
        }) as unknown as MediaQueryList,
    );
    const user = userEvent.setup();
    render(<Header />);
    await user.click(screen.getByRole('button', { name: 'Открыть меню' }));
    expect(document.body.style.overflow).toBe('hidden');

    act(() => widen());
    expect(document.body.style.overflow).toBe('');
  });
});
