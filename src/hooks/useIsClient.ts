import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/**
 * false во время пререндера и первой гидратации, true — после неё.
 * Нужен для порталов в document.body, которых нет на сервере.
 */
export function useIsClient(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
