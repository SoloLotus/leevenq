/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Базовый путь сборки, одинаковый для клиентской и SSR‑сборки (см. vite.config.ts). */
  readonly APP_BASE: string;
  /** Год сборки — его видит пререндер. */
  readonly BUILD_YEAR: number;
}
