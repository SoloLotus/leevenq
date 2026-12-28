import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/**
 * Год для копирайта. В готовом HTML стоит год сборки, а после гидратации —
 * текущий. Без этого после Нового года разметка расходится и React падает в ошибку.
 */
export function useCurrentYear(): number {
  return useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => import.meta.env.BUILD_YEAR,
  );
}
