import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { WhatsAppFab } from './WhatsAppFab';

type Entry = { target: Element; isIntersecting: boolean };

describe('WhatsAppFab', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.innerHTML = '';
  });

  it('shows up only when no other WhatsApp button is on screen', () => {
    let notify: (entries: Entry[]) => void = () => {};
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: (entries: Entry[]) => void) {
          notify = callback;
        }
        observe() {}
        disconnect() {}
      },
    );
    const hero = document.body.appendChild(document.createElement('div'));
    hero.setAttribute('data-has-cta', '');
    render(<WhatsAppFab />);
    const link = screen.getByLabelText('Написать в WhatsApp');
    expect(link).toHaveClass('invisible');

    act(() => notify([{ target: hero, isIntersecting: true }]));
    expect(link).toHaveClass('invisible');

    act(() => notify([{ target: hero, isIntersecting: false }]));
    expect(link).toHaveClass('visible');
    expect(link.getAttribute('href')).toContain('wa.me');
  });
});
