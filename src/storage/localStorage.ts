import type { StorageAdapter } from '../core/types.js';

const STORAGE_KEY = 'e25d_lang';

export function createLocalStorage(): StorageAdapter {
  return {
    get() {
      try {
        return globalThis.localStorage?.getItem(STORAGE_KEY) ?? null;
      } catch {
        return null;
      }
    },
    set(lang: string) {
      try {
        globalThis.localStorage?.setItem(STORAGE_KEY, lang);
      } catch {
        // SSR or restricted environment
      }
    },
  };
}
