import { useSyncExternalStore, useCallback } from 'react';
import { subscribe, getLanguage } from '../core/store.js';
import { createTranslationProxy } from '../core/translator.js';
import type { InterpolationParams } from '../core/types.js';

export function useTranslation<K extends string>(
  translations: Record<string, Record<K, string>>,
): Record<K, string & ((params: InterpolationParams) => string)> {
  const lang = useSyncExternalStore(
    subscribe,
    getLanguage,
    () => 'en',
  );

  return createTranslationProxy(translations, () => lang);
}

export function useLanguage(): string {
  return useSyncExternalStore(subscribe, getLanguage, () => 'en');
}
