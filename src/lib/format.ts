const priceFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
});

/** 10000 → «10 000 ₽» (с неразрывными пробелами, как принято в русской типографике). */
export function formatPrice(value: number): string {
  return priceFormatter.format(value);
}

/** 10000 → «10 000» — число без валюты, для крупной типографики. */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat('ru-RU').format(value);
}

const pluralRules = new Intl.PluralRules('ru-RU');

/**
 * Склонение по числу: plural(3, ['месяц', 'месяца', 'месяцев']) → «месяца».
 * Формы: [one, few, many].
 */
export function plural(count: number, forms: readonly [string, string, string]): string {
  const rule = pluralRules.select(count);
  if (rule === 'one') return forms[0];
  if (rule === 'few') return forms[1];
  return forms[2];
}
