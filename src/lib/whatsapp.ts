/**
 * Работа со ссылками WhatsApp (click‑to‑chat).
 * Документация: https://faq.whatsapp.com/5913398998672934
 */

/** Оставляет только цифры: '+7 (928) 123-45-67' → '79281234567'. */
export function normalizeWhatsAppNumber(raw: string): string {
  return raw.replace(/\D/g, '');
}

/** Номер считается настроенным, если в нём от 10 до 15 цифр (стандарт E.164). */
export function isWhatsAppConfigured(raw: string): boolean {
  const digits = normalizeWhatsAppNumber(raw);
  return digits.length >= 10 && digits.length <= 15;
}

/**
 * Строит ссылку https://wa.me/<номер>?text=<сообщение>.
 * Если номер не задан — ссылка открывает WhatsApp с готовым текстом,
 * а получателя пользователь выбирает сам (ссылка всё равно рабочая).
 */
export function buildWhatsAppUrl(phone: string, message?: string): string {
  const digits = isWhatsAppConfigured(phone) ? normalizeWhatsAppNumber(phone) : '';
  const url = new URL(`https://wa.me/${digits}`);
  if (message?.trim()) url.searchParams.set('text', message.trim());
  return url.toString();
}
