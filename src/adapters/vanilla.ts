import { subscribe, getLanguage } from '../core/store.js';
import { createTranslationProxy } from '../core/translator.js';
import type { InterpolationParams } from '../core/types.js';

export function createTranslation<K extends string>(
  translations: Record<string, Record<K, string>>,
  onChange?: () => void,
): Record<K, string & ((params: InterpolationParams) => string)> {
  if (onChange) {
    subscribe(() => onChange());
  }

  return createTranslationProxy(translations);
}
