import { describe, it, expect, vi, beforeEach } from 'vitest';
import { createTranslationProxy, translateStatic } from '../src/core/translator.js';
import { resetStore } from '../src/core/store.js';

beforeEach(() => {
  resetStore();
});

const translations = {
  en: {
    welcome: 'Welcome',
    greeting: 'Hello {name}, you have {count} items',
    simple: 'Simple text',
  },
  tr: {
    welcome: 'Hoş geldiniz',
    greeting: 'Merhaba {name}, {count} öğeniz var',
    simple: 'Basit metin',
  },
};

describe('translator', () => {
  it('returns translation for current language', () => {
    const t = createTranslationProxy(translations, () => 'en');
    expect(`${t.welcome}`).toBe('Welcome');
  });

  it('returns translation for different language', () => {
    const t = createTranslationProxy(translations, () => 'tr');
    expect(`${t.welcome}`).toBe('Hoş geldiniz');
  });

  it('falls back to English when key missing in language', () => {
    const partial = {
      en: { hello: 'Hello', bye: 'Goodbye' },
      tr: { hello: 'Merhaba' },
    };
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const t = createTranslationProxy(partial, () => 'tr');
    expect(`${t.bye}`).toBe('Goodbye');
    warn.mockRestore();
  });

  it('returns key string when no translation exists', () => {
    const empty = { en: {} as Record<string, string> };
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const t = createTranslationProxy(empty, () => 'en');
    expect(`${t.missing}`).toBe('missing');
    warn.mockRestore();
  });

  it('interpolates parameters via function call', () => {
    const t = createTranslationProxy(translations, () => 'en');
    const result = t.greeting({ name: 'Ali', count: 5 });
    expect(result).toBe('Hello Ali, you have 5 items');
  });

  it('interpolates parameters in other languages', () => {
    const t = createTranslationProxy(translations, () => 'tr');
    const result = t.greeting({ name: 'Ali', count: 5 });
    expect(result).toBe('Merhaba Ali, 5 öğeniz var');
  });

  it('keeps placeholder when param is missing', () => {
    const t = createTranslationProxy(translations, () => 'en');
    const result = t.greeting({ name: 'Ali' });
    expect(result).toBe('Hello Ali, you have {count} items');
  });
});

describe('translateStatic', () => {
  it('returns static translation for given language', () => {
    const t = translateStatic(translations, 'tr');
    expect(`${t.welcome}`).toBe('Hoş geldiniz');
  });

  it('supports parameter interpolation', () => {
    const t = translateStatic(translations, 'en');
    const result = t.greeting({ name: 'Test', count: 3 });
    expect(result).toBe('Hello Test, you have 3 items');
  });
});
