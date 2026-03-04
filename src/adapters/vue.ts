import { ref, onUnmounted, type Ref } from 'vue';
import { subscribe, getLanguage } from '../core/store.js';
import { createTranslationProxy } from '../core/translator.js';
import type { InterpolationParams } from '../core/types.js';

export function useTranslation<K extends string>(
  translations: Record<string, Record<K, string>>,
) {
  const lang = ref(getLanguage()) as Ref<string>;

  const unsubscribe = subscribe((newLang) => {
    lang.value = newLang;
  });

  onUnmounted(unsubscribe);

  return createTranslationProxy(translations, () => lang.value);
}

export function useLanguage(): Ref<string> {
  const lang = ref(getLanguage()) as Ref<string>;

  const unsubscribe = subscribe((newLang) => {
    lang.value = newLang;
  });

  onUnmounted(unsubscribe);

  return lang;
}
