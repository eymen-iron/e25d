import type { StorageAdapter } from '../core/types.js';

export function createMemoryStorage(initial?: string): StorageAdapter {
  let value: string | null = initial ?? null;
  return {
    get() {
      return value;
    },
    set(lang: string) {
      value = lang;
    },
  };
}
