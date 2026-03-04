import { describe, it, expect, beforeEach } from 'vitest';
import { e25d, getLanguage, subscribe, resetStore } from '../src/core/store.js';
import { createMemoryStorage } from '../src/storage/memory.js';

beforeEach(() => {
  resetStore();
});

describe('e25d store', () => {
  it('defaults to "en"', () => {
    expect(e25d.language).toBe('en');
    expect(getLanguage()).toBe('en');
  });

  it('sets language via proxy', () => {
    e25d.language = 'tr';
    expect(e25d.language).toBe('tr');
    expect(getLanguage()).toBe('tr');
  });

  it('notifies listeners on language change', () => {
    const calls: string[] = [];
    e25d.onChange((lang) => calls.push(lang));

    e25d.language = 'tr';
    e25d.language = 'ru';

    expect(calls).toEqual(['tr', 'ru']);
  });

  it('does not notify when same language is set', () => {
    const calls: string[] = [];
    e25d.onChange((lang) => calls.push(lang));

    e25d.language = 'en';
    expect(calls).toEqual([]);
  });

  it('unsubscribes listener', () => {
    const calls: string[] = [];
    const unsub = e25d.onChange((lang) => calls.push(lang));

    e25d.language = 'tr';
    unsub();
    e25d.language = 'ru';

    expect(calls).toEqual(['tr']);
  });

  it('writes to storage on change', () => {
    const storage = createMemoryStorage();
    e25d.storage(storage);

    e25d.language = 'tr';
    expect(storage.get()).toBe('tr');
  });

  it('reads initial language from storage', () => {
    const storage = createMemoryStorage('ru');
    e25d.storage(storage);

    expect(e25d.language).toBe('ru');
  });

  it('subscribe helper works', () => {
    const calls: string[] = [];
    const unsub = subscribe((lang) => calls.push(lang));

    e25d.language = 'tr';
    unsub();
    e25d.language = 'ru';

    expect(calls).toEqual(['tr']);
  });
});
