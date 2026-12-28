import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Accordion } from './Accordion';

const items = [
  { question: 'Первый вопрос?', answer: 'Первый ответ.' },
  { question: 'Второй вопрос?', answer: 'Второй ответ.' },
];

describe('Accordion', () => {
  it('opens the first answer by default and wires ARIA attributes', () => {
    render(<Accordion items={items} />);
    const first = screen.getByRole('button', { name: 'Первый вопрос?' });
    expect(first).toHaveAttribute('aria-expanded', 'true');
    const panel = document.getElementById(first.getAttribute('aria-controls')!);
    expect(panel).toHaveAttribute('role', 'region');
    expect(panel).not.toHaveAttribute('inert');
  });

  it('keeps a single answer open at a time', async () => {
    const user = userEvent.setup();
    render(<Accordion items={items} />);
    const first = screen.getByRole('button', { name: 'Первый вопрос?' });
    const second = screen.getByRole('button', { name: 'Второй вопрос?' });

    await user.click(second);
    expect(second).toHaveAttribute('aria-expanded', 'true');
    expect(first).toHaveAttribute('aria-expanded', 'false');

    await user.click(second);
    expect(second).toHaveAttribute('aria-expanded', 'false');
  });

  it('is operable from the keyboard', async () => {
    const user = userEvent.setup();
    render(<Accordion items={items} defaultOpen={null} />);
    await user.tab();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Второй вопрос?' })).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(screen.getByRole('button', { name: 'Второй вопрос?' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
  });
});
