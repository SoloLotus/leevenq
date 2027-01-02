import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { site } from '@/config/site';
import { Gallery } from './Gallery';

const photoButtons = () => screen.getAllByRole('button', { name: /^Открыть фото/ });

describe('Gallery', () => {
  it('shows a preview first and every photo after «Показать все»', async () => {
    const user = userEvent.setup();
    render(<Gallery />);
    expect(photoButtons()).toHaveLength(8);
    await user.click(screen.getByRole('button', { name: /^Показать все фото/ }));
    expect(photoButtons()).toHaveLength(site.gallery.items.length);
    expect(screen.getByRole('button', { name: 'Свернуть' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
  });

  it('shows only student works, without category filters', () => {
    render(<Gallery />);
    expect(screen.queryByRole('group', { name: 'Фильтр фотографий' })).not.toBeInTheDocument();
    const interior = ['classroom', 'drafting', 'lounge', 'flowers', 'bouquet'];
    expect(site.gallery.items.filter((i) => interior.some((n) => i.src?.includes(n)))).toEqual([]);
  });

  it('opens an accessible lightbox with keyboard navigation and Escape', async () => {
    const user = userEvent.setup();
    render(<Gallery />);
    const first = photoButtons()[0]!;
    await user.click(first);

    const dialog = await screen.findByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    const total = site.gallery.items.length;
    expect(within(dialog).getByText(`1 / ${total}`)).toBeInTheDocument();

    await user.keyboard('{ArrowRight}');
    expect(within(dialog).getByText(`2 / ${total}`)).toBeInTheDocument();
    await user.keyboard('{ArrowLeft}{ArrowLeft}');
    expect(within(dialog).getByText(`${total} / ${total}`)).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(first).toHaveFocus();
  });
});
