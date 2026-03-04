import type { StorageAdapter } from '../core/types.js';

const COOKIE_NAME = 'e25d_lang';

function parseCookies(): Record<string, string> {
  try {
    const cookieStr = globalThis.document?.cookie ?? '';
    const cookies: Record<string, string> = {};
    for (const pair of cookieStr.split(';')) {
      const [key, value] = pair.trim().split('=');
      if (key && value) cookies[key] = decodeURIComponent(value);
    }
    return cookies;
  } catch {
    return {};
  }
}

export function createCookieStorage(
  maxAge: number = 365 * 24 * 60 * 60,
): StorageAdapter {
  return {
    get() {
      return parseCookies()[COOKIE_NAME] ?? null;
    },
    set(lang: string) {
      try {
        globalThis.document.cookie = `${COOKIE_NAME}=${encodeURIComponent(lang)};path=/;max-age=${maxAge};SameSite=Lax`;
      } catch {
        // SSR environment
      }
    },
  };
}
