import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { site } from '@/config/site';
import App from './App';

describe('App', () => {
  it('renders the page in Russian with a single h1', () => {
    render(<App />);
    const h1 = screen.getAllByRole('heading', { level: 1 });
    expect(h1).toHaveLength(1);
    expect(h1[0]).toHaveTextContent(site.hero.title);
  });

  it('has no broken in-page links: every #anchor points to an existing element', () => {
    const { container } = render(<App />);
    const anchors = Array.from(
      container.ownerDocument.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'),
    );
    expect(anchors.length).toBeGreaterThan(10);
    for (const a of anchors) {
      const id = a.getAttribute('href')!.slice(1);
      expect(document.getElementById(id), `#${id}`).not.toBeNull();
    }
  });

  it('opens external links safely in a new tab', () => {
    render(<App />);
    const external = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]'));
    expect(external.length).toBeGreaterThan(0);
    for (const a of external) {
      expect(a.rel).toContain('noopener');
      expect(a.href).toMatch(/^https:\/\//);
    }
  });

  it('every image has alternative text', () => {
    render(<App />);
    for (const img of Array.from(document.querySelectorAll('img'))) {
      expect(img.getAttribute('alt')?.trim()).toBeTruthy();
    }
  });

  it('opens and closes the mobile menu with focus management', async () => {
    const user = userEvent.setup();
    render(<App />);
    const burger = screen.getByRole('button', { name: 'Открыть меню' });
    expect(burger).toHaveAttribute('aria-expanded', 'false');

    await user.click(burger);
    expect(burger).toHaveAttribute('aria-expanded', 'true');
    const menu = screen.getByRole('dialog', { name: 'Меню' });
    for (const item of site.navigation) {
      expect(within(menu).getByRole('link', { name: item.label })).toBeInTheDocument();
    }
    expect(document.body.style.overflow).toBe('hidden');

    await user.keyboard('{Escape}');
    expect(burger).toHaveAttribute('aria-expanded', 'false');
    expect(document.body.style.overflow).toBe('');
    expect(burger).toHaveFocus();
  });
});
