import { describe, expect, it } from 'vitest';
import { formatPrice, plural } from './format';

describe('formatPrice', () => {
  it('uses Russian grouping and the rouble sign', () => {
    // Intl ставит неразрывные пробелы — нормализуем для сравнения.
    expect(formatPrice(10000).replace(/\s/g, ' ')).toBe('10 000 ₽');
  });
});

describe('plural', () => {
  const forms = ['месяц', 'месяца', 'месяцев'] as const;
  it.each([
    [1, 'месяц'],
    [3, 'месяца'],
    [5, 'месяцев'],
    [11, 'месяцев'],
    [21, 'месяц'],
    [22, 'месяца'],
  ])('%i → %s', (n, expected) => {
    expect(plural(n, forms)).toBe(expected);
  });
});
