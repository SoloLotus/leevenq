import { describe, expect, it } from 'vitest';
import { fullLocation, mapLink } from './contacts';

describe('school address', () => {
  it('shows the floor to visitors but leaves it out of the map search', () => {
    expect(fullLocation().replaceAll('\u00a0', ' ')).toBe(
      'Чеченская Республика, г. Гудермес, ТД «Жемчужина», 2 этаж',
    );
    expect(decodeURIComponent(mapLink())).toBe(
      'https://yandex.ru/maps/?text=Чеченская Республика, г. Гудермес, ТД «Жемчужина»',
    );
  });
});
