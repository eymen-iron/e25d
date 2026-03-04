import { translateStatic } from './core/translator.js';
import type { InterpolationParams } from './core/types.js';

export function translate<K extends string>(
  translations: Record<string, Record<K, string>>,
  lang: string,
): Record<K, string & ((params: InterpolationParams) => string)> {
  return translateStatic(translations, lang);
}
