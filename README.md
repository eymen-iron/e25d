# e25d

Lightweight, framework-agnostic i18n library. Zero dependencies, TypeScript-first, Proxy-based reactive state.

## Features

- **Zero dependencies** — core has no runtime deps
- **TypeScript-first** — full autocomplete on translation keys
- **Framework-agnostic** — React, Vue, Svelte, vanilla JS, Node.js
- **Proxy-based reactive state** — `e25d.language = 'tr'` updates everything
- **Pluggable storage** — localStorage, cookie, or custom
- **SSR-ready** — works in Next.js server components, Nuxt, SvelteKit
- **Tiny** — ~3KB minified

## Install

```bash
npm install e25d
# or
pnpm add e25d
```

### From GitHub (private/dev)

```bash
npm install github:username/e25d
```

## Quick Start

### 1. Define translations

```ts
// locales/home.ts
import { defineTranslations } from 'e25d';

export default defineTranslations({
  en: {
    welcome: 'Welcome',
    subtitle: 'Best prices for you',
    greeting: 'Hello {name}',
  },
  tr: {
    welcome: 'Hoş geldiniz',
    subtitle: 'Sizin için en iyi fiyatlar',
    greeting: 'Merhaba {name}',
  },
});
```

### 2. Setup storage (once, at app entry)

```ts
import { e25d } from 'e25d';

// Browser — localStorage
e25d.storage(e25d.localStorage());

// or cookie (SSR-friendly)
e25d.storage(e25d.cookie());

// or custom
e25d.storage({
  get: () => fetchFromDB(),
  set: (lang) => saveToDB(lang),
});
```

### 3. Use in your framework

#### React / Next.js (Client)

```tsx
import { useTranslation } from 'e25d/react';
import home from '@/locales/home';

function HomePage() {
  const t = useTranslation(home);
  return (
    <div>
      <h1>{`${t.welcome}`}</h1>
      <p>{t.greeting({ name: 'Ali' })}</p>
    </div>
  );
}
```

#### Next.js Server Component

```tsx
import { translate } from 'e25d/server';
import home from '@/locales/home';

export default function HomePage() {
  const t = translate(home, 'tr');
  return <h1>{`${t.welcome}`}</h1>;
}
```

#### Vue

```vue
<script setup lang="ts">
import { useTranslation } from 'e25d/vue';
import home from '@/locales/home';

const t = useTranslation(home);
</script>

<template>
  <h1>{{ `${t.welcome}` }}</h1>
</template>
```

#### Svelte

```svelte
<script lang="ts">
import { createTranslation } from 'e25d/vanilla';
import { e25d } from 'e25d';
import home from './locales/home';

const t = createTranslation(home);

// Reactivity: re-render on language change
let lang = e25d.language;
e25d.onChange((l) => { lang = l; });
</script>

<h1>{`${t.welcome}`}</h1>
```

#### Vanilla JS

```ts
import { createTranslation } from 'e25d/vanilla';
import { e25d } from 'e25d';
import home from './locales/home';

const t = createTranslation(home, () => {
  // Called when language changes
  document.title = `${t.welcome}`;
});

document.title = `${t.welcome}`;
```

## Change Language

```ts
import { e25d } from 'e25d';

// Set language — triggers all listeners + writes to storage
e25d.language = 'tr';

// Read current language
console.log(e25d.language); // 'tr'

// Listen to changes
const unsub = e25d.onChange((lang) => {
  console.log('Language changed to:', lang);
});

// Unsubscribe
unsub();
```

## Parameter Interpolation

```ts
// Definition
{ greeting: 'Hello {name}, you have {count} items' }

// Usage
t.greeting({ name: 'Ali', count: 5 })
// → "Hello Ali, you have 5 items"
```

## Fallback Behavior

1. Current language translation → found? return it
2. English (`en`) translation → found? return it (+ console.warn in dev)
3. Return the key string itself

## Custom Storage Adapter

```ts
import { e25d, type StorageAdapter } from 'e25d';

const dbStorage: StorageAdapter = {
  get() {
    return localStorage.getItem('my_app_lang');
  },
  set(lang) {
    localStorage.setItem('my_app_lang', lang);
    // sync to server
    fetch('/api/lang', { method: 'POST', body: lang });
  },
};

e25d.storage(dbStorage);
```

## API Reference

### Core (`e25d`)

| Export | Description |
|--------|-------------|
| `e25d` | Global store. Set `e25d.language`, call `e25d.storage()`, `e25d.onChange()` |
| `defineTranslations(map)` | Type helper for translation objects |
| `getLanguage()` | Get current language |
| `subscribe(fn)` | Subscribe to language changes, returns unsubscribe |

### `e25d/react`

| Export | Description |
|--------|-------------|
| `useTranslation(translations)` | React hook, re-renders on language change |
| `useLanguage()` | Returns current language string |

### `e25d/vue`

| Export | Description |
|--------|-------------|
| `useTranslation(translations)` | Vue composable |
| `useLanguage()` | Returns reactive `Ref<string>` |

### `e25d/vanilla`

| Export | Description |
|--------|-------------|
| `createTranslation(translations, onChange?)` | Plain JS, optional change callback |

### `e25d/server`

| Export | Description |
|--------|-------------|
| `translate(translations, lang)` | Static lookup, no global state |

## License

MIT
