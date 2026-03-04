import type { StorageAdapter, Listener, E25dStore } from './types.js';
import { createLocalStorage } from '../storage/localStorage.js';
import { createCookieStorage } from '../storage/cookie.js';
import { createMemoryStorage } from '../storage/memory.js';

const DEFAULT_LANG = 'en';

let currentLang = DEFAULT_LANG;
let storageAdapter: StorageAdapter | null = null;
const listeners = new Set<Listener>();

function notifyListeners() {
  for (const listener of listeners) {
    listener(currentLang);
  }
}

function initFromStorage() {
  if (storageAdapter) {
    const stored = storageAdapter.get();
    if (stored) {
      currentLang = stored;
    }
  }
}

export const e25d: E25dStore = new Proxy(
  {
    storage(adapter: StorageAdapter) {
      storageAdapter = adapter;
      initFromStorage();
    },
    onChange(listener: Listener): () => void {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    localStorage: createLocalStorage,
    cookie: createCookieStorage,
    memory: createMemoryStorage,
  } as E25dStore & {
    localStorage: typeof createLocalStorage;
    cookie: typeof createCookieStorage;
    memory: typeof createMemoryStorage;
  },
  {
    get(target, prop) {
      if (prop === 'language') return currentLang;
      return Reflect.get(target, prop);
    },
    set(target, prop, value) {
      if (prop === 'language') {
        if (typeof value !== 'string') return false;
        if (value === currentLang) return true;
        currentLang = value;
        storageAdapter?.set(value);
        notifyListeners();
        return true;
      }
      return Reflect.set(target, prop, value);
    },
  },
);

export function getLanguage(): string {
  return currentLang;
}

export function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function resetStore() {
  currentLang = DEFAULT_LANG;
  storageAdapter = null;
  listeners.clear();
}
