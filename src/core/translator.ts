import type { InterpolationParams } from './types.js';
import { getLanguage } from './store.js';

const PARAM_RE = /\{(\w+)\}/g;

function interpolate(
  template: string,
  params: InterpolationParams,
): string {
  return template.replace(PARAM_RE, (_, key: string) => {
    const val = params[key];
    return val !== undefined ? String(val) : `{${key}}`;
  });
}

function resolve<K extends string>(
  translations: Record<string, Record<K, string>>,
  lang: string,
  key: K,
): string {
  const value = translations[lang]?.[key];
  if (value !== undefined) return value;

  if (lang !== 'en') {
    const fallback = translations['en']?.[key];
    if (fallback !== undefined) {
      if (typeof process !== 'undefined' && process.env?.NODE_ENV !== 'production') {
        console.warn(`[e25d] Missing translation for "${String(key)}" in "${lang}", falling back to "en"`);
      }
      return fallback;
    }
  }

  if (typeof process !== 'undefined' && process.env?.NODE_ENV !== 'production') {
    console.warn(`[e25d] Missing translation key: "${String(key)}"`);
  }
  return String(key);
}

export function createTranslationProxy<K extends string>(
  translations: Record<string, Record<K, string>>,
  getLang: () => string = getLanguage,
): Record<K, string & ((params: InterpolationParams) => string)> {
  return new Proxy({} as Record<K, string & ((params: InterpolationParams) => string)>, {
    get(_, prop: string) {
      const key = prop as K;
      const lang = getLang();
      const value = resolve(translations, lang, key);

      const fn = (params: InterpolationParams) => interpolate(value, params);

      fn.toString = () => value;
      fn[Symbol.toPrimitive] = () => value;

      return fn;
    },
  });
}

export function translateStatic<K extends string>(
  translations: Record<string, Record<K, string>>,
  lang: string,
): Record<K, string & ((params: InterpolationParams) => string)> {
  return createTranslationProxy(translations, () => lang);
}
