import { describe, expect, it } from 'vitest';
import { buildWhatsAppUrl, isWhatsAppConfigured, normalizeWhatsAppNumber } from './whatsapp';

describe('normalizeWhatsAppNumber', () => {
  it('keeps digits only', () => {
    expect(normalizeWhatsAppNumber('+7 (928) 123-45-67')).toBe('79281234567');
  });
});

describe('isWhatsAppConfigured', () => {
  it.each([
    ['', false],
    ['123', false],
    ['79281234567', true],
    ['+7 928 123 45 67', true],
    ['1234567890123456', false],
  ])('%s → %s', (input, expected) => {
    expect(isWhatsAppConfigured(input)).toBe(expected);
  });
});

describe('buildWhatsAppUrl', () => {
  it('builds a click-to-chat link with an encoded message', () => {
    const url = new URL(buildWhatsAppUrl('+7 (928) 123-45-67', 'Привет!\nИмя: Аня'));
    expect(url.origin).toBe('https://wa.me');
    expect(url.pathname).toBe('/79281234567');
    expect(url.searchParams.get('text')).toBe('Привет!\nИмя: Аня');
  });

  it('falls back to a recipient-less link when the number is not configured', () => {
    const url = new URL(buildWhatsAppUrl('', 'Текст'));
    expect(url.pathname).toBe('/');
    expect(url.searchParams.get('text')).toBe('Текст');
  });

  it('omits the text parameter for an empty message', () => {
    expect(buildWhatsAppUrl('79281234567', '   ')).toBe('https://wa.me/79281234567');
  });
});
