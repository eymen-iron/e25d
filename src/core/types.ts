export interface StorageAdapter {
  get(): string | null;
  set(lang: string): void;
}

export type Listener = (lang: string) => void;

export type TranslationRecord = Record<string, string>;

export type TranslationMap<K extends string = string> = Record<
  string,
  Record<K, string>
>;

export type InterpolationParams = Record<string, string | number>;

export type TranslationProxy<K extends string> = {
  [P in K]: string & ((params: InterpolationParams) => string);
};

export interface E25dStore {
  language: string;
  storage(adapter: StorageAdapter): void;
  onChange(listener: Listener): () => void;
}

export function defineTranslations<
  L extends string,
  K extends string,
>(translations: Record<L, Record<K, string>>): Record<L, Record<K, string>> {
  return translations;
}
