import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { site } from '@/config/site';
import { Reviews } from './Reviews';

describe('Reviews', () => {
  it('opens and closes the full list with one button', async () => {
    const user = userEvent.setup();
    render(<Reviews />);
    const button = screen.getByRole('button', { name: /^Читать все отзывы/ });
    expect(button).toHaveAttribute('aria-expanded', 'false');
    await user.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(button).toHaveTextContent('Свернуть отзывы');
    await user.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'false');
  });

  it('keeps every review in the page and marks the Chechen one', () => {
    const { container } = render(<Reviews />);
    expect(container.querySelectorAll('blockquote')).toHaveLength(site.reviews.items.length);
    expect(container.querySelectorAll('blockquote[lang="ce"]')).toHaveLength(1);
  });
});
