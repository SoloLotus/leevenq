/** Типы конфигурации сайта. Менять обычно не требуется. */

export interface Photo {
  /** URL, путь из /public (например '/images/school/classroom.webp') или null — заглушка. */
  src: string | null;
  /** Описание для незрячих пользователей и поисковиков. Обязательно. */
  alt: string;
  /** CSS object-position, чтобы выбрать фокус кадра, например '50% 30%'. */
  position?: string;
  /** Размеры файла в пикселях: по ним браузер заранее резервирует место. */
  width?: number;
  height?: number;
  /** Есть копии разных размеров в AVIF и WebP (создаются `npm run images`). */
  responsive?: boolean;
}

export type SectionId = 'home' | 'about' | 'program' | 'gallery' | 'reviews' | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
}

export type ShiftId = 'morning' | 'afternoon';

export interface Shift {
  id: ShiftId;
  label: string;
  short: string;
  time: string;
}

export interface ProgramMonth {
  number: number;
  title: string;
  level: string;
  topics: TitledText[];
  practice: string;
}

export interface GalleryItem extends Photo {
  caption: string;
}

export interface Review {
  text: string;
  /** 'ce' — отзыв на чеченском (нужно программам чтения с экрана). */
  lang?: 'ce';
}

export interface TitledText {
  title: string;
  text: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    fullName: string;
    tagline: string;
    description: string;
    foundedYearsAgo: number;
  };
  url: string;
  hideFromSearch: boolean;
  contacts: {
    whatsapp: string;
    phoneDisplay: string;
    city: string;
    region: string;
    address: string;
    addressNote: string;
    instagram: string;
    telegram: string;
  };
  navigation: NavItem[];
  hero: {
    title: string;
    lead: string;
    highlights: { value: string; label: string }[];
    cta: string;
    image: Photo;
    detailImage: Photo;
  };
  about: {
    title: string;
    text: string;
    points: TitledText[];
    image: Photo;
  };
  course: {
    title: string;
    lead: string;
    durationMonths: number;
    pricePerMonth: number;
    currency: 'RUB';
    facts: string[];
    shifts: Shift[];
    studyDays: string;
    daysOff: string;
    materialsNote: string;
  };
  program: {
    title: string;
    lead: string;
    months: ProgramMonth[];
    approach: {
      eyebrow: string;
      title: string;
      text: string;
      points: TitledText[];
      image: Photo;
    };
  };
  gallery: {
    title: string;
    lead: string;
    items: GalleryItem[];
  };
  reviews: {
    title: string;
    lead: string;
    items: Review[];
  };
  faq: {
    title: string;
    items: { q: string; a: string }[];
  };
  contact: {
    title: string;
    text: string;
    buttonHint: string;
    whatsappMessage: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string;
    ogImage: string;
  };
}
