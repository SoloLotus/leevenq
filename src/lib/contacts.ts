import { site } from '@/config/site';
import { buildWhatsAppUrl } from './whatsapp';

/** Ссылка WhatsApp на номер школы с готовым сообщением из настроек. */
export function whatsappLink(message: string = site.contact.whatsappMessage): string {
  return buildWhatsAppUrl(site.contacts.whatsapp, message);
}

/** Ссылка для звонка по номеру школы. */
export function telLink(): string {
  return `tel:+${site.contacts.whatsapp.replace(/\D/g, '')}`;
}

/** Атрибуты для любой кнопки или ссылки, ведущей в чат WhatsApp. */
export const whatsappProps = {
  href: whatsappLink(),
  target: '_blank',
  rel: 'noopener noreferrer',
} as const;

/** Регион и город — то, что известно всегда. */
const area = () => [site.contacts.region, `г. ${site.contacts.city}`];

/** Переносить строку можно только после запятой, а не внутри «ТД «Жемчужина»». */
const unbroken = (part: string) => part.replaceAll(' ', '\u00a0');

/** Полный адрес для посетителей: регион, город, здание, этаж. */
export function fullLocation(): string {
  const { address, addressNote } = site.contacts;
  return [...area(), address, addressNote].filter(Boolean).map(unbroken).join(', ');
}

/** Ссылка на Яндекс Карты по адресу школы. */
export function mapLink(): string {
  return `https://yandex.ru/maps/?text=${encodeURIComponent([...area(), site.contacts.address].filter(Boolean).join(', '))}`;
}
