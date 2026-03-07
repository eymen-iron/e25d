'use client';

import { useRouter } from 'next/navigation';

export default function LangSwitcher({ lang }: { lang: string }) {
  const router = useRouter();

  const switchTo = (newLang: string) => {
    document.cookie = `e25d_lang=${newLang};path=/;max-age=${365 * 24 * 60 * 60};SameSite=Lax`;
    router.refresh();
  };

  return (
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      {['en', 'tr'].map((l) => (
        <button
          key={l}
          onClick={() => switchTo(l)}
          style={{
            padding: '0.4rem 1rem',
            background: lang === l ? '#646cff' : undefined,
            color: lang === l ? '#fff' : undefined,
            borderColor: lang === l ? '#646cff' : undefined,
          }}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
