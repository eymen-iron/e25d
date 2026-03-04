import { describe, it, expect } from 'vitest';
import { translate } from '../src/server.js';

const translations = {
  en: {
    title: 'Home',
    greeting: 'Hello {name}',
  },
  tr: {
    title: 'Ana Sayfa',
    greeting: 'Merhaba {name}',
  },
};

describe('server translate', () => {
  it('returns translation for specified language', () => {
    const t = translate(translations, 'tr');
    expect(`${t.title}`).toBe('Ana Sayfa');
  });

  it('falls back to English', () => {
    const partial = {
      en: { hello: 'Hello' },
      tr: {} as Record<string, string>,
    };
    const t = translate(partial, 'tr');
    expect(`${t.hello}`).toBe('Hello');
  });

  it('supports parameter interpolation', () => {
    const t = translate(translations, 'tr');
    expect(t.greeting({ name: 'Ali' })).toBe('Merhaba Ali');
  });

  it('works with unknown language by falling back to en', () => {
    const t = translate(translations, 'fr');
    expect(`${t.title}`).toBe('Home');
  });
});
